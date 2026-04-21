import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link, useParams, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  BarChart3,
  Calendar,
  CircleDollarSign,
  Clock,
  LayoutDashboard,
  Pencil,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeader } from "../components/SectionHeader";
import {
  useGetInvestment,
  useIsAdmin,
  useRemoveInvestment,
} from "../hooks/useBackend";
import { COLORS } from "../lib/colorConstants";
import type { Investment } from "../types";

// ── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(ns: bigint): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(Number(ns / 1_000_000n)));
}

function calcCompound(principal: number, ratePercent: number, years: number) {
  const total = principal * (1 + ratePercent / 100) ** years;
  return { total: Math.round(total), gain: Math.round(total - principal) };
}

// ── Risk badge ────────────────────────────────────────────────────────────────

const riskConfig: Record<
  string,
  { label: string; bg: string; text: string; border: string }
> = {
  Low: {
    label: "Low Risk",
    bg: "bg-[oklch(0.62_0.18_145/0.12)]",
    text: "text-[oklch(0.72_0.15_145)]",
    border: "border-[oklch(0.62_0.18_145/0.30)]",
  },
  Medium: {
    label: "Medium Risk",
    bg: "bg-[oklch(0.72_0.18_55/0.12)]",
    text: "text-[oklch(0.82_0.16_55)]",
    border: "border-[oklch(0.72_0.18_55/0.30)]",
  },
  High: {
    label: "High Risk",
    bg: "bg-destructive/12",
    text: "text-destructive",
    border: "border-destructive/30",
  },
};

function RiskBadge({ level }: { level: string }) {
  const cfg = riskConfig[level] ?? riskConfig.Medium;
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1.5 rounded-full text-xs font-display font-semibold border",
        cfg.bg,
        cfg.text,
        cfg.border,
      )}
    >
      {cfg.label}
    </span>
  );
}

// ── Glass stat card ────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-xl p-4 border transition-smooth",
        accent
          ? "border-[oklch(0.675_0.115_62/0.35)] bg-[oklch(0.675_0.115_62/0.07)]"
          : "border-[oklch(0.675_0.115_62/0.12)] bg-[oklch(0.10_0.003_60)]",
      )}
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className={cn("w-4 h-4", accent && "text-gold")} />
        <span className="text-[10px] font-display uppercase tracking-widest">
          {label}
        </span>
      </div>
      <p
        className={cn(
          "text-xl font-display font-bold tabular-nums",
          accent ? "text-gold" : "text-foreground",
        )}
      >
        {value}
      </p>
    </div>
  );
}

// ── Gold separator ────────────────────────────────────────────────────────────

function GoldDivider() {
  return (
    <div
      className="w-full rounded-full"
      style={{
        height: "1px",
        background:
          "linear-gradient(to right, transparent, oklch(0.675 0.115 62 / 0.4), transparent)",
      }}
      aria-hidden="true"
    />
  );
}

// ── Projection period logic ───────────────────────────────────────────────────

interface ProjectionPeriod {
  label: string;
  months: number;
  years: number;
}

function formatPeriodLabel(months: number): string {
  if (months % 12 === 0) {
    const yrs = months / 12;
    return yrs === 1 ? "1 Year" : `${yrs} Years`;
  }
  return `${months} Months`;
}

function getProjectionPeriods(timelineMonths: bigint): ProjectionPeriod[] {
  const total = Math.max(1, Number(timelineMonths));
  let candidateMonths: number[];

  if (total <= 6) {
    candidateMonths = [total];
  } else if (total <= 12) {
    candidateMonths = [6, total];
  } else if (total <= 24) {
    candidateMonths = [6, 12, 18, total].filter((m) => m <= total);
  } else if (total <= 36) {
    candidateMonths = [6, 12, 24, total].filter((m) => m <= total);
  } else if (total <= 60) {
    const steps: number[] = [];
    for (let m = 12; m < total; m += 12) steps.push(m);
    steps.push(total);
    candidateMonths = steps;
  } else if (total <= 120) {
    const steps: number[] = [];
    for (let m = 24; m < total; m += 24) steps.push(m);
    steps.push(total);
    candidateMonths = steps;
  } else {
    const steps: number[] = [];
    for (let m = 60; m < total; m += 60) steps.push(m);
    steps.push(total);
    candidateMonths = steps;
  }

  const unique = [...new Set(candidateMonths)].sort((a, b) => a - b);
  return unique.slice(0, 5).map((m) => ({
    label: formatPeriodLabel(m),
    months: m,
    years: m / 12,
  }));
}

// ── Return Calculator ─────────────────────────────────────────────────────────

function ReturnCalculator({ investment }: { investment: Investment }) {
  const [rawAmount, setRawAmount] = useState<string>(
    String(investment.minimumInvestment),
  );

  const amount = useMemo(() => {
    const n = Number.parseFloat(rawAmount.replace(/[^0-9.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [rawAmount]);

  const periods = useMemo(
    () => getProjectionPeriods(investment.timelineMonths),
    [investment.timelineMonths],
  );

  const projections = useMemo(
    () =>
      periods.map((p) => ({
        ...p,
        result: calcCompound(amount, investment.expectedReturnPercent, p.years),
      })),
    [periods, amount, investment.expectedReturnPercent],
  );

  const colsClass =
    projections.length <= 2
      ? "grid-cols-2"
      : projections.length === 3
        ? "grid-cols-3"
        : projections.length === 4
          ? "grid-cols-2 sm:grid-cols-4"
          : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";

  return (
    <div
      className="glass-card"
      style={{ padding: "1.5rem" }}
      data-ocid="return-calculator"
    >
      <SectionHeader title="Return Calculator" className="mb-6" />

      {/* Amount input */}
      <div className="space-y-2 mb-6">
        <label
          htmlFor="invest-amount"
          className="text-[10px] font-display uppercase tracking-[0.18em] text-muted-foreground block"
        >
          Investment Amount
        </label>
        <div className="relative">
          <span
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-display"
            aria-hidden="true"
          >
            $
          </span>
          <input
            id="invest-amount"
            data-ocid="calc-amount-input"
            type="text"
            inputMode="decimal"
            value={rawAmount}
            onChange={(e) => setRawAmount(e.target.value)}
            placeholder={String(investment.minimumInvestment)}
            className="w-full pl-8 pr-4 py-3 rounded-lg font-display text-foreground text-sm transition-smooth focus:outline-none"
            style={{
              background: "oklch(0.09 0.002 60)",
              border: "1px solid oklch(0.675 0.115 62 / 0.22)",
              boxShadow: "none",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "oklch(0.675 0.115 62 / 0.6)";
              e.currentTarget.style.boxShadow =
                "0 0 0 2px oklch(0.675 0.115 62 / 0.12)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor =
                "oklch(0.675 0.115 62 / 0.22)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
        </div>
        {amount > 0 && amount < investment.minimumInvestment && (
          <p
            className="text-xs text-destructive font-display"
            data-ocid="calc-min-error"
          >
            Minimum investment is {formatCurrency(investment.minimumInvestment)}
          </p>
        )}
      </div>

      {/* Projection results: stat-strip style */}
      <div className={`grid ${colsClass} gap-3`}>
        {projections.map((p) => (
          <div
            key={p.months}
            className="flex flex-col gap-1.5 rounded-lg p-3"
            style={{
              background: "oklch(0.09 0.002 60)",
              border: "1px solid oklch(0.675 0.115 62 / 0.15)",
            }}
          >
            <span className="text-[10px] font-display uppercase tracking-[0.14em] text-muted-foreground">
              {p.label}
            </span>
            <span className="font-mono font-bold text-gold text-lg leading-none tabular-nums">
              +{formatCurrency(p.result.gain)}
            </span>
            <span className="text-[10px] text-muted-foreground">
              Total:{" "}
              <span className="text-foreground font-semibold tabular-nums">
                {formatCurrency(p.result.total)}
              </span>
            </span>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <p className="mt-5 text-xs text-muted-foreground leading-relaxed font-body">
        Projections assume {investment.expectedReturnPercent}% annual return,
        compounded yearly, over the project's{" "}
        {Number(investment.timelineMonths)}-month timeline. These are estimates
        only and do not guarantee future performance.
      </p>
    </div>
  );
}

// ── Loading skeleton ──────────────────────────────────────────────────────────

function DetailSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <Skeleton className="h-8 w-48 bg-muted/50" />
      <Skeleton className="h-10 w-2/3 bg-muted/50" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((k) => (
          <Skeleton key={k} className="h-24 bg-muted/50 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-36 bg-muted/50 rounded-xl" />
      <Skeleton className="h-56 bg-muted/50 rounded-xl" />
    </div>
  );
}

// ── 404 state ─────────────────────────────────────────────────────────────────

function NotFound({ onBack }: { onBack: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-6 text-center"
      data-ocid="investment-not-found"
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{
          background: "oklch(0.12 0.003 60)",
          border: "1px solid oklch(0.675 0.115 62 / 0.15)",
        }}
      >
        <CircleDollarSign className="w-8 h-8 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-display font-bold text-foreground">
          Project Not Found
        </h2>
        <p className="text-sm text-muted-foreground max-w-sm font-body">
          This investment opportunity doesn't exist or may have been removed.
        </p>
      </div>
      <button
        type="button"
        onClick={onBack}
        className="btn-gold flex items-center gap-2"
        data-ocid="back-to-projects-404"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </button>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export function InvestmentDetailPage() {
  const { investmentId } = useParams({ strict: false }) as {
    investmentId: string;
  };
  const router = useRouter();
  const { data: isAdmin } = useIsAdmin();
  const removeInvestment = useRemoveInvestment();

  const id = useMemo(() => {
    const n = Number.parseInt(investmentId, 10);
    return Number.isFinite(n) ? BigInt(n) : undefined;
  }, [investmentId]);

  const { data: investment, isLoading } = useGetInvestment(id);
  const handleBack = () => router.history.back();

  async function handleDelete() {
    if (!id || !window.confirm("Remove this investment opportunity?")) return;
    await removeInvestment.mutateAsync(id);
    router.navigate({ to: "/portal/projects" });
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: COLORS.bgDark }}
      data-ocid="investment-detail-page"
    >
      {/* ── Top nav bar ─────────────────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 border-b backdrop-blur-sm"
        style={{
          background: "oklch(0.09 0.002 60 / 0.92)",
          borderColor: "oklch(0.675 0.115 62 / 0.18)",
        }}
        data-ocid="detail-topnav"
      >
        <div className="max-w-[1400px] mx-auto px-6 h-11 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-xs font-display">
            <Link
              to="/dashboard"
              className="flex items-center gap-1.5 text-muted-foreground hover:text-gold transition-colors duration-200 font-semibold uppercase tracking-widest group"
              data-ocid="nav-dashboard-link"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <span
              className="mx-1.5"
              style={{ color: "oklch(0.675 0.115 62 / 0.3)" }}
            >
              /
            </span>
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center gap-1.5 text-muted-foreground hover:text-gold transition-colors duration-200 font-semibold uppercase tracking-widest"
              data-ocid="nav-projects-link"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Projects</span>
            </button>
          </div>
          <span
            className="text-[10px] font-display font-semibold uppercase tracking-[0.25em] hidden sm:block"
            style={{ color: "oklch(0.675 0.115 62 / 0.5)" }}
          >
            Victorium Capital · Investor Portal
          </span>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 py-10 space-y-8">
        {isLoading ? (
          <DetailSkeleton />
        ) : !investment ? (
          <NotFound onBack={handleBack} />
        ) : (
          <>
            {/* ── Hero heading ────────────────────────────────────────────── */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <RiskBadge level={String(investment.riskLevel)} />
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-display border"
                  style={{
                    color: "oklch(0.55 0 0)",
                    borderColor: "oklch(0.675 0.115 62 / 0.15)",
                    background: "oklch(0.12 0.003 60)",
                  }}
                >
                  <Calendar className="w-3 h-3" />
                  Listed {formatDate(investment.createdAt)}
                </span>
              </div>

              <h1
                className="font-display font-black uppercase text-foreground leading-tight tracking-[0.08em]"
                style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
              >
                {investment.name}
              </h1>

              {/* Expected return in large gold */}
              <div className="flex items-center gap-4">
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-mono font-bold text-gold tabular-nums leading-none"
                    style={{ fontSize: "3rem" }}
                  >
                    {investment.expectedReturnPercent}%
                  </span>
                  <span className="text-sm text-muted-foreground font-display uppercase tracking-widest">
                    p.a. expected return
                  </span>
                </div>
              </div>

              {/* Gold separator */}
              <GoldDivider />
            </div>

            {/* ── KPI stat grid ────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard
                icon={TrendingUp}
                label="Expected Return"
                value={`${investment.expectedReturnPercent}% p.a.`}
                accent
              />
              <StatCard
                icon={CircleDollarSign}
                label="Min. Investment"
                value={formatCurrency(investment.minimumInvestment)}
              />
              <StatCard
                icon={Clock}
                label="Timeline"
                value={`${Number(investment.timelineMonths)} months`}
              />
              <StatCard
                icon={BarChart3}
                label="Risk Level"
                value={String(investment.riskLevel)}
              />
            </div>

            {/* ── About — glass-card ────────────────────────────────────────── */}
            <div className="glass-card p-6 space-y-4">
              <SectionHeader title="About This Opportunity" className="mb-4" />
              <GoldDivider />
              <p className="text-foreground leading-relaxed whitespace-pre-line font-body pt-2">
                {investment.description}
              </p>
            </div>

            {/* ── Return calculator ─────────────────────────────────────────── */}
            <ReturnCalculator investment={investment} />

            {/* ── Risk analysis — glass-card ────────────────────────────────── */}
            <div className="glass-card p-6 space-y-4">
              <SectionHeader title="Risk Analysis" className="mb-4" />
              <GoldDivider />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  {
                    level: "Low",
                    label: "Low Risk",
                    desc: "Capital preservation focus, steady yields.",
                  },
                  {
                    level: "Medium",
                    label: "Medium Risk",
                    desc: "Balanced growth and income, moderate volatility.",
                  },
                  {
                    level: "High",
                    label: "High Risk",
                    desc: "High return potential, significant capital at risk.",
                  },
                ].map((r) => {
                  const isActive = String(investment.riskLevel) === r.level;
                  const cfg = riskConfig[r.level] ?? riskConfig.Medium;
                  return (
                    <div
                      key={r.level}
                      className={cn(
                        "rounded-lg p-4 border transition-smooth",
                        cfg.bg,
                        cfg.border,
                        isActive ? "opacity-100" : "opacity-40",
                      )}
                    >
                      <p
                        className={cn(
                          "font-display font-semibold text-sm mb-1",
                          cfg.text,
                        )}
                      >
                        {r.label}
                      </p>
                      <p className="text-xs text-muted-foreground font-body">
                        {r.desc}
                      </p>
                      {isActive && (
                        <span
                          className={cn(
                            "mt-2 inline-block text-[10px] font-display font-bold uppercase tracking-widest",
                            cfg.text,
                          )}
                        >
                          ✓ This Project
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── Admin actions ─────────────────────────────────────────────── */}
            {isAdmin && (
              <div className="flex items-center gap-3 pt-2">
                <Link
                  to="/portal/admin"
                  className="btn-gold flex items-center gap-2"
                  data-ocid="edit-investment-btn"
                >
                  <Pencil className="w-4 h-4" />
                  Edit Project
                </Link>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                  disabled={removeInvestment.isPending}
                  className="flex items-center gap-2 uppercase tracking-wider text-xs font-display"
                  data-ocid="delete-investment-btn"
                >
                  <Trash2 className="w-4 h-4" />
                  {removeInvestment.isPending ? "Removing…" : "Remove Project"}
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer
        className="border-t mt-16"
        style={{
          background: "oklch(0.09 0.002 60 / 0.6)",
          borderColor: "oklch(0.675 0.115 62 / 0.10)",
        }}
      >
        <div className="max-w-4xl mx-auto px-6 py-5 text-center text-xs text-muted-foreground font-display">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold transition-colors-fast"
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
