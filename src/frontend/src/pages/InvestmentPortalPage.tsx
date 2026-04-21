import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BarChart2,
  Briefcase,
  Clock,
  DollarSign,
  LayoutDashboard,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { KpiCard } from "../components/KpiCard";
import { SectionHeader } from "../components/SectionHeader";
import { useListInvestments } from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import { COLORS } from "../lib/colorConstants";
import type { Investment } from "../types";

// ── Risk badge ────────────────────────────────────────────────────────────────
type RiskLevel = "Low" | "Medium" | "High";

const riskStyles: Record<
  RiskLevel,
  { dot: string; bg: string; text: string; border: string }
> = {
  Low: {
    dot: "bg-[oklch(0.62_0.18_145)]",
    bg: "bg-[oklch(0.62_0.18_145/0.10)]",
    text: "text-[oklch(0.72_0.15_145)]",
    border: "border-[oklch(0.62_0.18_145/0.30)]",
  },
  Medium: {
    dot: "bg-[oklch(0.72_0.18_55)]",
    bg: "bg-[oklch(0.72_0.18_55/0.10)]",
    text: "text-[oklch(0.82_0.16_55)]",
    border: "border-[oklch(0.72_0.18_55/0.30)]",
  },
  High: {
    dot: "bg-destructive",
    bg: "bg-destructive/10",
    text: "text-destructive",
    border: "border-destructive/30",
  },
};

function RiskBadge({ level, label }: { level: string; label: string }) {
  const s = riskStyles[(level as RiskLevel) ?? "Medium"] ?? riskStyles.Medium;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-display font-semibold border",
        s.bg,
        s.text,
        s.border,
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", s.dot)} />
      {label}
    </span>
  );
}

// ── Investment card ───────────────────────────────────────────────────────────
function InvestmentCard({
  inv,
  t,
  formatCurrency,
}: {
  inv: Investment;
  t: ReturnType<typeof useLocale>["t"];
  formatCurrency: (n: number) => string;
}) {
  const excerpt =
    inv.description.length > 110
      ? `${inv.description.slice(0, 107)}…`
      : inv.description;

  const riskLabel =
    inv.riskLevel === "Low"
      ? t.portal.riskLowLabel
      : inv.riskLevel === "High"
        ? t.portal.riskHighLabel
        : t.portal.riskMediumLabel;

  return (
    <article
      className="glass-card flex flex-col overflow-hidden transition-smooth group"
      data-ocid="investment-card"
    >
      {/* Card header: subtle gold gradient strip */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, oklch(0.675 0.115 62 / 0.6) 50%, transparent 100%)",
          opacity: 0.7,
        }}
        aria-hidden="true"
      />

      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Top row: name + risk badge */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-sm text-foreground uppercase leading-snug line-clamp-2 min-w-0 tracking-wide">
            {inv.name}
          </h3>
          <RiskBadge level={String(inv.riskLevel)} label={riskLabel} />
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed flex-1 font-body">
          {excerpt}
        </p>

        {/* Return — hero number */}
        <div
          className="rounded-lg px-4 py-3 flex items-end justify-between gap-4"
          style={{
            background: "oklch(0.675 0.115 62 / 0.05)",
            border: "1px solid oklch(0.675 0.115 62 / 0.18)",
          }}
        >
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-display uppercase tracking-[0.18em] text-muted-foreground">
              {t.portal.expectedReturn}
            </span>
            <span
              className="font-mono font-bold text-gold leading-none tabular-nums"
              style={{ fontSize: "2.25rem" }}
            >
              {inv.expectedReturnPercent.toFixed(1)}%
            </span>
          </div>
          <TrendingUp
            className="w-8 h-8 shrink-0"
            style={{ color: "oklch(0.675 0.115 62 / 0.25)" }}
          />
        </div>

        {/* Meta row */}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
          <div className="flex flex-col gap-0.5">
            <dt className="text-[10px] font-display uppercase tracking-widest text-muted-foreground flex items-center gap-1">
              <DollarSign className="w-3 h-3" />
              {t.portal.minInvestment}
            </dt>
            <dd className="font-display font-semibold text-sm text-foreground tabular-nums">
              {formatCurrency(inv.minimumInvestment)}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="text-[10px] font-display uppercase tracking-widest text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {t.portal.timeline}
            </dt>
            <dd className="font-display font-semibold text-sm text-foreground tabular-nums">
              {inv.timelineMonths} {t.portal.months}
            </dd>
          </div>
        </dl>
      </div>

      {/* CTA footer */}
      <div className="px-5 pb-5">
        <Link
          to="/portal/projects/$investmentId"
          params={{ investmentId: String(inv.id) }}
          className="btn-gold flex items-center justify-center gap-2 w-full py-2.5"
          style={{ borderRadius: "0.5rem" }}
          data-ocid="view-details-btn"
        >
          {t.portal.viewDetails}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

// ── Skeleton card ─────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="glass-card p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <Skeleton className="h-5 w-40 bg-muted/60" />
        <Skeleton className="h-5 w-20 rounded-full bg-muted/60" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-full bg-muted/60" />
        <Skeleton className="h-3 w-5/6 bg-muted/60" />
        <Skeleton className="h-3 w-3/4 bg-muted/60" />
      </div>
      <Skeleton className="h-20 w-full rounded-lg bg-muted/60" />
      <div className="grid grid-cols-2 gap-4">
        <Skeleton className="h-10 bg-muted/60 rounded-lg" />
        <Skeleton className="h-10 bg-muted/60 rounded-lg" />
      </div>
      <Skeleton className="h-10 w-full rounded-lg bg-muted/60" />
    </div>
  );
}

// ── VC Monogram ───────────────────────────────────────────────────────────────
function VCMono({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 18 L40 62 L70 18"
        stroke="oklch(0.675 0.115 62)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M58 22 A22 22 0 1 0 58 58"
        stroke="oklch(0.675 0.115 62 / 0.5)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

// ── KPI computations ──────────────────────────────────────────────────────────
function computeKpis(investments: Investment[]) {
  if (!investments.length) return { count: 0, avgReturn: 0, minInvestment: 0 };
  const count = investments.length;
  const avgReturn =
    investments.reduce((s, i) => s + i.expectedReturnPercent, 0) / count;
  const minInvestment = Math.min(
    ...investments.map((i) => i.minimumInvestment),
  );
  return { count, avgReturn, minInvestment };
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function InvestmentPortalPage() {
  const { data: investments = [], isLoading } = useListInvestments();
  const { t, formatCurrency } = useLocale();
  const { count, avgReturn, minInvestment } = computeKpis(investments);

  return (
    <div
      className="min-h-screen"
      style={{ background: COLORS.bgDark }}
      data-ocid="investment-portal-page"
    >
      {/* ── Back to Dashboard bar ───────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 border-b backdrop-blur-sm"
        style={{
          background: "oklch(0.09 0.002 60 / 0.92)",
          borderColor: "oklch(0.675 0.115 62 / 0.18)",
        }}
        data-ocid="portal-topnav"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
          <Link
            to="/dashboard"
            className="btn-gold flex items-center gap-2 py-1.5 px-3 text-xs"
            data-ocid="back-to-dashboard-link"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>{t.portal.backToDashboard}</span>
          </Link>
          <span
            className="text-[10px] font-display font-semibold uppercase tracking-[0.28em] hidden sm:block"
            style={{ color: "oklch(0.675 0.115 62 / 0.5)" }}
          >
            Victorium Capital · {t.portal.title}
          </span>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.075 0.003 60) 0%, oklch(0.10 0.005 62) 55%, oklch(0.08 0.002 60) 100%)",
        }}
      >
        {/* Gold radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, oklch(0.675 0.115 62 / 0.07) 0%, transparent 70%)",
          }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(196,168,74,0.03) 0px, rgba(196,168,74,0.03) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, rgba(196,168,74,0.03) 0px, rgba(196,168,74,0.03) 1px, transparent 1px, transparent 48px)",
          }}
        />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-6">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center gold-glow"
            style={{
              background: "oklch(0.12 0.003 60)",
              border: "1px solid oklch(0.675 0.115 62 / 0.25)",
            }}
          >
            <VCMono className="w-12 h-12" />
          </div>

          <span className="badge-gold">Victorium Capital</span>

          <h1
            className="brand-heading text-foreground max-w-3xl leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            {t.portal.title.split(" ")[0]}{" "}
            <span className="text-gold">
              {t.portal.title.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <p className="text-base text-muted-foreground max-w-xl leading-relaxed font-body">
            {t.portal.subtitle}
          </p>

          <a
            href="#projects"
            className="btn-gold mt-2 flex items-center gap-2 px-7 py-3 text-sm"
            style={{ borderRadius: "0.625rem" }}
            data-ocid="hero-cta"
          >
            <Briefcase className="w-4 h-4" />
            {t.portal.browseProjects}
          </a>
        </div>
      </section>

      {/* ── KPI strip ───────────────────────────────────────────────────────── */}
      <section
        className="border-b"
        style={{
          background: "oklch(0.10 0.003 60 / 0.8)",
          borderColor: "oklch(0.675 0.115 62 / 0.12)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {["k1", "k2", "k3"].map((k) => (
                <Skeleton key={k} className="h-28 bg-muted/40 rounded-lg" />
              ))}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              data-ocid="kpi-strip"
            >
              <KpiCard
                label={t.portal.activeProjects}
                value={String(count)}
                icon={<Briefcase className="w-4 h-4" />}
                accent
              />
              <KpiCard
                label={t.portal.avgExpectedReturn}
                value={`${avgReturn.toFixed(1)}%`}
                icon={<BarChart2 className="w-4 h-4" />}
                trend="up"
              />
              <KpiCard
                label={t.portal.minInvestmentAvailable}
                value={minInvestment > 0 ? formatCurrency(minInvestment) : "—"}
                icon={<Wallet className="w-4 h-4" />}
              />
            </div>
          )}
        </div>
      </section>

      {/* ── Project grid ────────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14"
      >
        <SectionHeader
          title={t.portal.currentProjects}
          subtitle={
            isLoading
              ? t.portal.loadingOpportunities
              : t.portal.opportunitiesAvailable(count)
          }
          className="mb-10"
        />

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
              <SkeletonCard key={k} />
            ))}
          </div>
        ) : investments.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 gap-5 text-center"
            data-ocid="empty-state"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: "oklch(0.12 0.003 60)",
                border: "1px solid oklch(0.675 0.115 62 / 0.15)",
              }}
            >
              <Briefcase className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-semibold text-lg text-foreground">
                {t.portal.noOpportunitiesYet}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm font-body">
                {t.portal.noOpportunitiesDesc}
              </p>
            </div>
            <Link
              to="/portal/admin"
              className="btn-gold flex items-center gap-2"
              data-ocid="admin-link"
            >
              {t.portal.goToAdmin}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="projects-grid"
          >
            {investments.map((inv, i) => (
              <div key={inv.id} data-ocid={`investment-card.${i + 1}`}>
                <InvestmentCard
                  inv={inv}
                  t={t}
                  formatCurrency={formatCurrency}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer
        className="border-t mt-8"
        style={{
          background: "oklch(0.09 0.002 60 / 0.6)",
          borderColor: "oklch(0.675 0.115 62 / 0.10)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-display">
          <span className="flex items-center gap-2">
            <VCMono className="w-5 h-5" />
            <span
              className="font-semibold uppercase tracking-widest"
              style={{ color: "oklch(0.675 0.115 62 / 0.7)" }}
            >
              Victorium Capital
            </span>
          </span>
          <span>
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors-fast"
            >
              Built with love using caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
