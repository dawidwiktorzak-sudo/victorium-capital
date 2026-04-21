import { Skeleton } from "@/components/ui/skeleton";
import {
  BarChart3,
  CalendarDays,
  Clock,
  DollarSign,
  Download,
  TrendingUp,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import { useDistributions, useInvestorCapital } from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import { COLORS } from "../lib/colorConstants";
import type { Distribution } from "../types";

type PeriodFilter = "all" | "ytd" | "q1" | "q2" | "q3" | "q4";

const PERIOD_LABELS: Record<PeriodFilter, string> = {
  all: "All Time",
  ytd: "YTD",
  q1: "Q1",
  q2: "Q2",
  q3: "Q3",
  q4: "Q4",
};

// ── Custom Tooltip ────────────────────────────────────────────────────────────
interface TooltipPayloadItem {
  value: number;
  payload: { month: string; amount: number; year: number };
}

function CustomTooltip({
  active,
  payload,
  formatCurrency,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  formatCurrency: (n: number) => string;
}) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      className="rounded-lg px-3 py-2 text-sm shadow-lg"
      style={{
        background: COLORS.tooltipBg,
        border: `1px solid ${COLORS.tooltipBorder}`,
      }}
    >
      <p className="text-muted-foreground text-[10px] uppercase tracking-widest mb-1">
        {d.month} {d.year}
      </p>
      <p className="font-mono font-black text-gold">
        {formatCurrency(d.amount)}
      </p>
    </div>
  );
}

// ── Status Badge ──────────────────────────────────────────────────────────────
function DistStatusBadge({
  status,
  labels,
}: {
  status: Distribution["status"];
  labels: { paid: string; pending: string; scheduled: string };
}) {
  const STATUS_CONFIG: Record<
    Distribution["status"],
    { label: string; bg: string; text: string; border: string }
  > = {
    Paid: {
      label: labels.paid,
      bg: COLORS.positiveSubtle,
      text: COLORS.positiveBright,
      border: "oklch(0.62 0.18 145 / 0.35)",
    },
    Pending: {
      label: labels.pending,
      bg: COLORS.warningSubtle,
      text: COLORS.warning,
      border: "oklch(0.68 0.17 70 / 0.35)",
    },
    Scheduled: {
      label: labels.scheduled,
      bg: COLORS.goldSubtle,
      text: COLORS.gold,
      border: "oklch(0.675 0.115 62 / 0.35)",
    },
  };
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className="inline-flex items-center text-[10px] font-display font-bold uppercase tracking-widest px-2 py-0.5 rounded"
      style={{
        background: cfg.bg,
        color: cfg.text,
        border: `1px solid ${cfg.border}`,
      }}
    >
      {cfg.label}
    </span>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon,
  highlight,
  loading,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  highlight?: boolean;
  loading?: boolean;
}) {
  return (
    <div
      className="glass-card stats-strip"
      style={
        highlight
          ? {
              borderColor: "oklch(0.675 0.115 62 / 0.3)",
            }
          : undefined
      }
      data-ocid={`distributions.kpi.${label.toLowerCase().replace(/\s+/g, "_")}`}
    >
      <div className="flex items-center justify-between w-full mb-1">
        <span className="stats-strip-label">{label}</span>
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center text-gold"
          style={{ background: COLORS.goldSubtle }}
        >
          {icon}
        </span>
      </div>
      {loading ? (
        <Skeleton className="h-10 w-36 bg-muted/40" />
      ) : (
        <p
          className={
            highlight
              ? "stats-strip-value"
              : "stats-strip-value stats-strip-value--white"
          }
        >
          {value}
        </p>
      )}
    </div>
  );
}

// ── CSV Export ────────────────────────────────────────────────────────────────
function exportCsv(data: Distribution[]) {
  const header = ["Date", "Description", "Amount", "Status"];
  const rows = data.map((d) => [
    d.date,
    `"${d.description.replace(/"/g, '""')}"`,
    d.amount.toString(),
    d.status,
  ]);
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `victorium-distributions-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export function DistributionsPage() {
  const { data: distributions, isLoading } = useDistributions();
  const { data: capital, isLoading: capitalLoading } = useInvestorCapital();
  const { t, formatCurrency } = useLocale();
  const [activePeriod, setActivePeriod] = useState<PeriodFilter>("all");

  const months = t.months as readonly string[];

  const sorted = useMemo(
    () =>
      distributions
        ? [...distributions].sort((a, b) => b.date.localeCompare(a.date))
        : [],
    [distributions],
  );

  const filteredRows = useMemo(() => {
    if (activePeriod === "all") return sorted;
    const year = new Date().getFullYear().toString();
    if (activePeriod === "ytd")
      return sorted.filter((d) => d.date.startsWith(year));
    const qMap: Record<string, string[]> = {
      q1: ["01", "02", "03"],
      q2: ["04", "05", "06"],
      q3: ["07", "08", "09"],
      q4: ["10", "11", "12"],
    };
    const months_ = qMap[activePeriod] ?? [];
    return sorted.filter((d) => {
      if (!d.date.startsWith(year)) return false;
      const m = d.date.slice(5, 7);
      return months_.includes(m);
    });
  }, [sorted, activePeriod]);

  const upcoming = useMemo(
    () =>
      sorted
        .filter((d) => d.status === "Scheduled" || d.status === "Pending")
        .slice(0, 3),
    [sorted],
  );

  const ytd = useMemo(() => {
    const year = new Date().getFullYear().toString();
    return (
      distributions
        ?.filter((d) => d.status === "Paid" && d.date.startsWith(year))
        .reduce((s, d) => s + d.amount, 0) ?? 0
    );
  }, [distributions]);

  const lastDistribution = useMemo(
    () => sorted.find((d) => d.status === "Paid"),
    [sorted],
  );

  const chartData = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
      const year = d.getFullYear();
      const month = d.getMonth();
      const label = months[month] ?? String(month + 1);
      const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
      const amount =
        distributions
          ?.filter(
            (dist) => dist.status === "Paid" && dist.date.startsWith(prefix),
          )
          .reduce((s, dist) => s + dist.amount, 0) ?? 0;
      return { month: label, year, amount };
    });
  }, [distributions, months]);

  const handleExport = useCallback(() => {
    if (filteredRows.length) exportCsv(filteredRows);
  }, [filteredRows]);

  const kpiLoading = isLoading || capitalLoading;

  const statusLabels = {
    paid: t.distributions.statusPaid,
    pending: t.distributions.statusPending,
    scheduled: t.distributions.statusScheduled,
  };

  return (
    <PageWrapper data-ocid="distributions.page">
      <SectionHeader
        title={t.distributions.title}
        subtitle={t.distributions.subtitle}
        actions={
          <button
            type="button"
            onClick={handleExport}
            disabled={!filteredRows.length}
            className="btn-gold flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            data-ocid="distributions.export_button"
          >
            <Download className="w-3.5 h-3.5" />
            {t.distributions.exportCsv}
          </button>
        }
      />

      {/* KPI Stat Cards */}
      <div
        className="grid grid-cols-2 lg:grid-cols-5 gap-3"
        data-ocid="distributions.summary"
      >
        <StatCard
          label={t.distributions.lastDistribution}
          value={formatCurrency(lastDistribution?.amount ?? 0)}
          icon={<DollarSign className="w-3.5 h-3.5" />}
          loading={kpiLoading}
        />
        <StatCard
          label={t.distributions.ytdDistributions}
          value={formatCurrency(ytd)}
          icon={<TrendingUp className="w-3.5 h-3.5" />}
          loading={kpiLoading}
        />
        <StatCard
          label={t.distributions.pending}
          value={formatCurrency(capital?.distributionsPending ?? 0)}
          icon={<Clock className="w-3.5 h-3.5" />}
          loading={kpiLoading}
        />
        <StatCard
          label={t.distributions.nextDistribution}
          value={capital?.nextDistributionDate || "—"}
          icon={<CalendarDays className="w-3.5 h-3.5" />}
          loading={kpiLoading}
        />
        <StatCard
          label={t.distributions.projectedAnnual}
          value={formatCurrency(capital?.projectedAnnualPayout ?? 0)}
          icon={<BarChart3 className="w-3.5 h-3.5" />}
          highlight
          loading={kpiLoading}
        />
      </div>

      {/* 12-month bar chart */}
      <div className="glass-card p-6" data-ocid="distributions.chart">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-sm text-foreground tracking-tight">
              {t.distributions.twelvemonthHistory}
            </h2>
            <p className="text-muted-foreground text-xs mt-0.5">
              {t.distributions.paidDistributionsByMonth}
            </p>
          </div>
          <span className="badge-gold">{t.distributions.paidOnly}</span>
        </div>

        {isLoading ? (
          <Skeleton className="h-52 w-full bg-muted/40 rounded-lg" />
        ) : (
          <ResponsiveContainer width="100%" height={210}>
            <BarChart
              data={chartData}
              barSize={22}
              margin={{ top: 4, right: 4, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                stroke={COLORS.borderDivider}
              />
              <XAxis
                dataKey="month"
                tick={{
                  fill: COLORS.tick,
                  fontSize: 11,
                  fontFamily: "General Sans",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v: number) =>
                  v === 0 ? "0" : formatCurrency(v)
                }
                tick={{
                  fill: COLORS.tick,
                  fontSize: 11,
                  fontFamily: "JetBrains Mono",
                }}
                axisLine={false}
                tickLine={false}
                width={64}
              />
              <Tooltip
                content={<CustomTooltip formatCurrency={formatCurrency} />}
                cursor={{ fill: COLORS.goldSubtle }}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell
                    key={`${entry.year}-${entry.month}`}
                    fill={
                      entry.amount > 0 ? COLORS.chartGold : COLORS.chartGrey
                    }
                    opacity={entry.amount > 0 ? 1 : 0.35}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Upcoming distributions */}
      {(upcoming.length > 0 || isLoading) && (
        <section data-ocid="distributions.upcoming">
          <SectionHeader
            title={t.distributions.upcomingDistributions}
            className="mb-5"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {isLoading
              ? [1, 2, 3].map((k) => (
                  <Skeleton key={k} className="h-24 bg-muted/40 rounded-xl" />
                ))
              : upcoming.map((d, i) => {
                  const isPending = d.status === "Pending";
                  return (
                    <div
                      key={d.id.toString()}
                      className="rounded-xl p-4 flex flex-col gap-2 transition-smooth hover:scale-[1.01]"
                      style={{
                        background: isPending
                          ? COLORS.warningSubtle
                          : COLORS.goldSubtle,
                        border: `1px solid ${isPending ? "oklch(0.68 0.17 70 / 0.28)" : COLORS.goldBorder}`,
                      }}
                      data-ocid={`distributions.upcoming.item.${i + 1}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-muted-foreground">
                          {d.date}
                        </span>
                        <DistStatusBadge
                          status={d.status}
                          labels={statusLabels}
                        />
                      </div>
                      <p className="stats-strip-value text-2xl">
                        {formatCurrency(d.amount)}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {d.description}
                      </p>
                    </div>
                  );
                })}
          </div>
        </section>
      )}

      {/* Distribution history table */}
      <section data-ocid="distributions.history">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div
            className="flex items-center gap-1.5"
            data-ocid="distributions.period_filters"
          >
            {(Object.keys(PERIOD_LABELS) as PeriodFilter[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setActivePeriod(p)}
                className="btn-gold text-[11px] px-3 py-1.5"
                style={
                  activePeriod === p
                    ? {
                        background: COLORS.goldSubtle,
                        borderColor: COLORS.gold,
                      }
                    : undefined
                }
                data-ocid={`distributions.filter.${p}`}
              >
                {PERIOD_LABELS[p]}
              </button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            {t.distributions.records(filteredRows.length)}
          </span>
        </div>

        {isLoading && (
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((k) => (
              <Skeleton key={k} className="h-12 bg-muted/40 rounded-lg" />
            ))}
          </div>
        )}

        {!isLoading && filteredRows.length === 0 && (
          <div
            className="glass-card rounded-xl p-14 text-center"
            data-ocid="distributions.empty_state"
          >
            <div
              className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4"
              style={{ background: COLORS.goldSubtle }}
            >
              <DollarSign className="w-5 h-5 text-gold" />
            </div>
            <p className="font-display font-bold text-foreground mb-1">
              {t.distributions.noDistributions}
            </p>
            <p className="text-sm text-muted-foreground">
              {t.distributions.noDistributionsDesc}
            </p>
          </div>
        )}

        {!isLoading && filteredRows.length > 0 && (
          <div
            className="glass-card rounded-xl overflow-hidden"
            data-ocid="distributions.table"
          >
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/20 bg-muted/20">
                  {[
                    { label: t.distributions.tableDate, align: "left" },
                    { label: t.distributions.tableDescription, align: "left" },
                    { label: t.distributions.tableAmount, align: "right" },
                    { label: t.distributions.tableStatus, align: "right" },
                  ].map(({ label, align }) => (
                    <th
                      key={label}
                      className={`px-5 py-3.5 font-display font-bold text-[10px] uppercase tracking-[0.14em] text-${align === "right" ? "right" : "left"} text-muted-foreground`}
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((d, i) => (
                  <tr
                    key={d.id.toString()}
                    className="transition-colors-fast hover:bg-primary/5 border-b border-border/10 last:border-0"
                    data-ocid={`distributions.item.${i + 1}`}
                  >
                    <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs whitespace-nowrap">
                      {d.date}
                    </td>
                    <td className="px-5 py-3.5 text-foreground min-w-0">
                      <span className="truncate block max-w-xs">
                        {d.description}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-bold text-sm whitespace-nowrap text-gold">
                      {formatCurrency(d.amount)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <DistStatusBadge
                        status={d.status}
                        labels={statusLabels}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </PageWrapper>
  );
}
