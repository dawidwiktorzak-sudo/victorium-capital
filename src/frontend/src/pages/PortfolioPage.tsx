import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import { useInvestorCapital, usePerformanceMetrics } from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import { CHART_COLORS, COLORS, TOOLTIP_STYLE } from "../lib/colorConstants";

// ── Helpers ───────────────────────────────────────────────────────────────────

function fmt(n: number | undefined, suffix = "%", decimals = 2): string {
  if (n === undefined || n === null) return "—";
  return `${n.toFixed(decimals)}${suffix}`;
}

function ltv2Color(v: number): string {
  if (v < 50) return COLORS.positive;
  if (v <= 70) return COLORS.warning;
  return COLORS.negative;
}

function dscr2Color(v: number): string {
  if (v >= 1.25) return COLORS.positive;
  if (v >= 1.0) return COLORS.warning;
  return COLORS.negative;
}

// ── Metric card — fully CSS-variable driven for light/dark ────────────────────

interface MetricCardProps {
  label: string;
  value: React.ReactNode;
  tooltip?: string;
  accentColor?: string;
  loading?: boolean;
  sub?: string;
  highlight?: boolean;
}

function MetricCard({
  label,
  value,
  tooltip,
  accentColor,
  loading,
  sub,
  highlight,
}: MetricCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative rounded-xl p-5 transition-smooth glass-card${highlight ? " border-primary/30" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {tooltip && hovered && (
        <div
          className="absolute -top-9 left-1/2 -translate-x-1/2 z-10 rounded-md px-3 py-1.5 text-xs font-display whitespace-nowrap pointer-events-none"
          style={TOOLTIP_STYLE}
        >
          {tooltip}
        </div>
      )}
      <p className="text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground">
        {label}
      </p>
      {loading ? (
        <Skeleton className="h-8 w-28 bg-muted/30 rounded mt-1" />
      ) : (
        <p
          className="kpi-number text-2xl leading-none"
          style={accentColor ? { color: accentColor } : undefined}
        >
          {value}
        </p>
      )}
      {!loading && sub && (
        <p className="text-[11px] mt-2 font-display text-muted-foreground">
          {sub}
        </p>
      )}
    </div>
  );
}

// ── LTV health bar card ───────────────────────────────────────────────────────

function LtvCard({
  value,
  loading,
  labels,
}: {
  value: number | undefined;
  loading: boolean;
  labels: { conservative: string; moderate: string; high: string };
}) {
  const v = value ?? 0;
  const color = ltv2Color(v);

  return (
    <div className="rounded-xl p-5 transition-smooth glass-card">
      <p className="text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground">
        LTV Ratio
      </p>
      {loading ? (
        <Skeleton className="h-8 w-24 bg-muted/30 rounded" />
      ) : (
        <>
          <p
            className="kpi-number text-2xl leading-none mb-3"
            style={{ color }}
          >
            {fmt(value)}
          </p>
          <div className="progress-gold">
            <div
              className="progress-gold-fill"
              style={{ width: `${Math.min(100, v)}%`, background: color }}
            />
          </div>
          <p className="text-[11px] mt-2 font-display text-muted-foreground">
            {v < 50
              ? labels.conservative
              : v <= 70
                ? labels.moderate
                : labels.high}
          </p>
        </>
      )}
    </div>
  );
}

// ── DSCR badge card ───────────────────────────────────────────────────────────

function DscrCard({
  value,
  loading,
  labels,
}: {
  value: number | undefined;
  loading: boolean;
  labels: { healthy: string; adequate: string; below: string };
}) {
  const v = value ?? 0;
  const color = dscr2Color(v);
  const badgeLabel =
    v >= 1.25 ? labels.healthy : v >= 1.0 ? labels.adequate : labels.below;

  return (
    <div className="rounded-xl p-5 transition-smooth glass-card">
      <p className="text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground">
        DSCR
      </p>
      {loading ? (
        <Skeleton className="h-8 w-20 bg-muted/30 rounded" />
      ) : (
        <>
          <p
            className="kpi-number text-2xl leading-none mb-2"
            style={{ color }}
          >
            {v ? v.toFixed(2) : "—"}
          </p>
          <span
            className="inline-block text-[10px] font-display font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide"
            style={{
              background: `${color}1a`,
              color,
              border: `1px solid ${color}44`,
            }}
          >
            {badgeLabel}
          </span>
        </>
      )}
    </div>
  );
}

// ── Donut tooltip ─────────────────────────────────────────────────────────────

function DonutTooltip({
  active,
  payload,
  formatCurrency,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number }>;
  formatCurrency: (n: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div style={TOOLTIP_STYLE} className="px-3 py-2">
      <span className="text-[11px] font-display text-muted-foreground">
        {payload[0].name}
      </span>
      <br />
      <span className="kpi-number text-sm text-gold">
        {formatCurrency(payload[0].value)}
      </span>
    </div>
  );
}

// ── Capital donut chart ───────────────────────────────────────────────────────

function CapitalDonut({
  invested,
  returned,
  equity,
  loading,
  labels,
  formatCurrency,
  title,
}: {
  invested: number;
  returned: number;
  equity: number;
  loading: boolean;
  labels: { invested: string; returned: string; equity: string };
  formatCurrency: (n: number) => string;
  title: string;
}) {
  const data = [
    { name: labels.invested, value: invested },
    { name: labels.returned, value: returned },
    { name: labels.equity, value: equity },
  ].filter((d) => d.value > 0);

  return (
    <div className="rounded-xl p-5 h-full glass-card">
      <p className="text-[10px] font-display uppercase tracking-widest mb-4 text-muted-foreground">
        {title}
      </p>
      {loading ? (
        <div className="flex items-center justify-center h-44">
          <Skeleton className="w-32 h-32 rounded-full bg-muted/30" />
        </div>
      ) : (
        <>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {data.map((entry, i) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_COLORS[i % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  content={<DonutTooltip formatCurrency={formatCurrency} />}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2.5">
            {data.map((d, i) => (
              <div
                key={d.name}
                className="flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-2 font-display text-muted-foreground">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: CHART_COLORS[i] }}
                  />
                  {d.name}
                </span>
                <span
                  className="kpi-number text-xs tabular-nums"
                  style={{ color: CHART_COLORS[i] }}
                >
                  {formatCurrency(d.value)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── Column divider label ──────────────────────────────────────────────────────

function ColumnLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-display uppercase tracking-widest mb-4 text-gold">
      {children}
    </p>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function PortfolioPage() {
  const { data: perf, isLoading: perfLoading } = usePerformanceMetrics();
  const { data: capital, isLoading: capitalLoading } = useInvestorCapital();
  const { t, formatCurrency } = useLocale();

  const fmtMoney = (n: number | undefined) =>
    n === undefined || n === null ? "—" : formatCurrency(n);

  return (
    <PageWrapper data-ocid="portfolio.page">
      {/* Page header */}
      <div className="pt-2">
        <p className="text-[11px] font-display uppercase tracking-[0.18em] mb-1 text-gold">
          Victorium Capital
        </p>
        <h1 className="font-display font-black text-3xl text-foreground tracking-tight leading-tight">
          {t.portfolio.title}
        </h1>
        <p className="text-sm mt-1.5 font-body text-muted-foreground">
          {t.portfolio.subtitle}
        </p>
      </div>

      {/* ── Performance Metrics ── */}
      <section data-ocid="portfolio.performance.section">
        <SectionHeader
          title={t.portfolio.performanceMetrics}
          className="mb-6"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          <MetricCard
            label={t.portfolio.netYield}
            value={fmt(perf?.netYield)}
            tooltip={t.portfolio.netYieldTooltip}
            loading={perfLoading}
            accentColor={COLORS.gold}
          />
          <MetricCard
            label={t.portfolio.grossYield}
            value={fmt(perf?.grossYield)}
            tooltip={t.portfolio.grossYieldTooltip}
            loading={perfLoading}
          />
          <MetricCard
            label={t.portfolio.cashOnCash}
            value={fmt(perf?.cashOnCashReturn)}
            accentColor={COLORS.positive}
            loading={perfLoading}
          />
          <MetricCard
            label={t.portfolio.portfolioIrr}
            value={fmt(perf?.portfolioIRR)}
            accentColor={COLORS.gold}
            loading={perfLoading}
            sub={t.portfolio.internalRateOfReturn}
            highlight
          />
          <MetricCard
            label={t.portfolio.equityMultiple}
            value={
              perf?.equityMultiple ? `${perf.equityMultiple.toFixed(2)}x` : "—"
            }
            loading={perfLoading}
          />
          <MetricCard
            label={t.portfolio.appreciation}
            value={fmt(perf?.appreciationSinceAcquisition)}
            accentColor={COLORS.positive}
            loading={perfLoading}
            sub={t.portfolio.appreciationSince}
          />

          <LtvCard
            value={perf?.ltv}
            loading={perfLoading}
            labels={{
              conservative: t.portfolio.conservativeLeverage,
              moderate: t.portfolio.moderateLeverage,
              high: t.portfolio.highLeverage,
            }}
          />

          <DscrCard
            value={perf?.dscr}
            loading={perfLoading}
            labels={{
              healthy: t.portfolio.healthyCoverage,
              adequate: t.portfolio.adequateMonitor,
              below: t.portfolio.belowThreshold,
            }}
          />

          {/* Equity created — gold highlight spanning full row */}
          <div className="col-span-2 md:col-span-3 xl:col-span-4 rounded-xl p-5 transition-smooth glass-card border-primary/25">
            <p className="text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground">
              {t.portfolio.equityCreated}
            </p>
            {perfLoading ? (
              <Skeleton className="h-10 w-40 bg-muted/30 rounded" />
            ) : (
              <div className="flex items-end gap-4 flex-wrap">
                <p className="kpi-number text-4xl leading-none text-gold">
                  {fmtMoney(perf?.equityCreated)}
                </p>
                <p className="text-xs mb-1 font-display text-muted-foreground">
                  {t.portfolio.appreciationSince}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Capital Structure ── */}
      <section data-ocid="portfolio.capital.section">
        <SectionHeader title={t.portfolio.capitalStructure} className="mb-6" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Capital Overview column */}
          <div className="space-y-3" data-ocid="portfolio.capital.overview">
            <ColumnLabel>{t.portfolio.capitalOverview}</ColumnLabel>
            <MetricCard
              label={t.portfolio.totalCapitalInvested}
              value={fmtMoney(capital?.totalCapitalInvested)}
              loading={capitalLoading}
            />
            <MetricCard
              label={t.portfolio.capitalReturned}
              value={fmtMoney(capital?.capitalReturned)}
              loading={capitalLoading}
            />
            <MetricCard
              label={t.portfolio.currentEquity}
              value={fmtMoney(capital?.currentEquity)}
              accentColor={COLORS.gold}
              loading={capitalLoading}
            />
            <MetricCard
              label={t.portfolio.ownershipPct}
              value={fmt(capital?.ownershipPercentage)}
              loading={capitalLoading}
            />
            <MetricCard
              label={t.portfolio.preferredReturn}
              value={fmtMoney(capital?.preferredReturnAccrued)}
              loading={capitalLoading}
              sub={t.portfolio.preferredReturnSub}
            />
          </div>

          {/* Donut chart */}
          <div className="lg:col-span-1">
            <CapitalDonut
              invested={capital?.totalCapitalInvested ?? 0}
              returned={capital?.capitalReturned ?? 0}
              equity={capital?.currentEquity ?? 0}
              loading={capitalLoading}
              labels={{
                invested: t.portfolio.capitalInvested,
                returned: t.portfolio.capitalReturnedLabel,
                equity: t.portfolio.currentEquityLabel,
              }}
              formatCurrency={(n) => formatCurrency(n)}
              title={t.portfolio.capitalStructure}
            />
          </div>

          {/* Distributions column */}
          <div
            className="space-y-3"
            data-ocid="portfolio.distributions.overview"
          >
            <ColumnLabel>{t.portfolio.distributionsSection}</ColumnLabel>
            <MetricCard
              label={t.portfolio.distributionsPaid}
              value={fmtMoney(capital?.distributionsPaid)}
              loading={capitalLoading}
            />
            <MetricCard
              label={t.portfolio.distributionsPending}
              value={fmtMoney(capital?.distributionsPending)}
              loading={capitalLoading}
            />
            <MetricCard
              label={t.portfolio.nextDistributionDate}
              value={capital?.nextDistributionDate || "—"}
              loading={capitalLoading}
            />

            {/* Projected Annual Payout — gold highlight */}
            <div className="rounded-xl p-5 transition-smooth glass-card border-primary/25">
              <p className="text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground">
                {t.portfolio.projectedAnnualPayout}
              </p>
              {capitalLoading ? (
                <Skeleton className="h-9 w-32 bg-muted/30 rounded" />
              ) : (
                <>
                  <p className="kpi-number text-3xl leading-none text-gold">
                    {fmtMoney(capital?.projectedAnnualPayout)}
                  </p>
                  <p className="text-[11px] mt-2 font-display text-muted-foreground">
                    {t.portfolio.annualDistributionForecast}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
