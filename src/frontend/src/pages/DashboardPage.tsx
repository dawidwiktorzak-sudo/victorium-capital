import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Building2,
  Calendar,
  Coins,
  DollarSign,
  Globe,
  Landmark,
  PercentCircle,
  Shield,
  TrendingDown,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiCard } from "../components/KpiCard";
import { KpiGrid } from "../components/KpiGrid";
import { PageHeader } from "../components/PageHeader";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import {
  useMetrics,
  useMonthlyRevenueTrend,
  useOccupancyTrend,
  usePortfolioMetrics,
  useRevenueByProperty,
} from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import { COLORS, TOOLTIP_STYLE } from "../lib/colorConstants";
import { useInvestorModeStore } from "../store/investorModeStore";

// ── Country module data ───────────────────────────────────────────────────────

const COUNTRY_MODULES = [
  {
    flag: "🇮🇸",
    name: "Iceland",
    fullName: "Iceland",
    path: "/portfolio/iceland",
    classification: "Stability Asset",
    classColor: COLORS.positive,
    classColorSubtle: COLORS.positiveSubtle,
    classBorder: "oklch(0.62 0.18 145 / 0.3)",
    portfolioValue: "$1,200,000",
    equity: "$680,000",
    currency: "ISK",
    status: "Stabilized",
    statusColor: COLORS.positive,
    statusBg: COLORS.positiveSubtle,
    role: "Long-term capital preservation & equity growth",
    accentColor: COLORS.chartGold,
    description: "Stabilized rental apartments, full occupancy",
  },
  {
    flag: "🇵🇦",
    name: "Panama",
    fullName: "Panama",
    path: "/portfolio/panama",
    classification: "Growth + USD Hedge",
    classColor: COLORS.neutral,
    classColorSubtle: COLORS.neutralSubtle,
    classBorder: "oklch(0.55 0.15 250 / 0.3)",
    portfolioValue: "$485,000",
    equity: "$285,000",
    currency: "USD",
    status: "Under Construction",
    statusColor: COLORS.neutral,
    statusBg: COLORS.neutralSubtle,
    role: "Preconstruction capital appreciation & USD diversification",
    accentColor: COLORS.chartBlue,
    description: "Playa Bonita preconstruction units",
  },
  {
    flag: "🇵🇹",
    name: "Madeira",
    fullName: "Madeira / Portugal",
    path: "/portfolio/madeira",
    classification: "Lifestyle + STR Cashflow",
    classColor: COLORS.warning,
    classColorSubtle: COLORS.warningSubtle,
    classBorder: "oklch(0.68 0.17 70 / 0.3)",
    portfolioValue: "$320,000",
    equity: "$195,000",
    currency: "EUR",
    status: "Value-Add / Renovation",
    statusColor: COLORS.warning,
    statusBg: COLORS.warningSubtle,
    role: "STR cashflow, value-add conversion & refinance strategy",
    accentColor: COLORS.chartGreen,
    description: "Multi-unit STR conversion, Calheta area",
  },
] as const;

const COUNTRY_DONUT_DATA = [
  { name: "Iceland", value: 59, color: COLORS.chartGold },
  { name: "Panama", value: 24, color: COLORS.chartBlue },
  { name: "Madeira", value: 17, color: COLORS.chartGreen },
];

const CURRENCY_DONUT_DATA = [
  { name: "ISK", value: 59, color: COLORS.chartGold, amount: "$1,200,000" },
  { name: "USD", value: 24, color: COLORS.chartBlue, amount: "$485,000" },
  { name: "EUR", value: 17, color: COLORS.chartGreen, amount: "$320,000" },
];

const ASSET_ROLES = [
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Stability Assets",
    subtitle: "Iceland",
    value: "$1,200,000",
    pct: "59%",
    desc: "Long-term capital preservation, stable ISK income",
    color: COLORS.chartGold,
    colorSubtle: COLORS.goldSubtle,
    borderColor: COLORS.goldBorder,
    ocid: "asset-role.stability",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: "Growth Assets",
    subtitle: "Panama",
    value: "$485,000",
    pct: "24%",
    desc: "USD hedge, capital appreciation, preconstruction upside",
    color: COLORS.chartBlue,
    colorSubtle: COLORS.neutralSubtle,
    borderColor: "oklch(0.55 0.15 250 / 0.25)",
    ocid: "asset-role.growth",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Lifestyle Assets",
    subtitle: "Madeira",
    value: "$320,000",
    pct: "17%",
    desc: "STR cashflow, lifestyle use, EUR refinance potential",
    color: COLORS.chartGreen,
    colorSubtle: COLORS.positiveSubtle,
    borderColor: "oklch(0.62 0.18 145 / 0.25)",
    ocid: "asset-role.lifestyle",
  },
] as const;

// ── Tooltip components ─────────────────────────────────────────────────────────

function RevenueTooltip({
  active,
  payload,
  label,
  formatCurrency,
  grossLabel,
  netLabel,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color?: string }>;
  label?: string;
  formatCurrency: (v: bigint | number) => string;
  grossLabel: string;
  netLabel: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div style={TOOLTIP_STYLE} className="px-3 py-2.5 min-w-[150px]">
      <p
        className="text-[11px] font-display mb-2"
        style={{ color: COLORS.tick }}
      >
        {label}
      </p>
      {payload.map((p) => (
        <div key={p.name} className="flex justify-between gap-4 mb-1">
          <span
            className="text-[11px] font-display"
            style={{ color: p.color ?? COLORS.gold }}
          >
            {p.name === "revenue" ? grossLabel : netLabel}
          </span>
          <span
            className="text-[11px] font-mono font-semibold tabular-nums"
            style={{ color: p.color ?? COLORS.gold }}
          >
            {formatCurrency(Math.round(p.value))}
          </span>
        </div>
      ))}
    </div>
  );
}

function OccupancyTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div style={TOOLTIP_STYLE} className="px-3 py-2 min-w-[110px]">
      <p
        className="text-[11px] font-display mb-1"
        style={{ color: COLORS.tick }}
      >
        {label}
      </p>
      <p
        className="text-sm font-mono font-semibold tabular-nums"
        style={{ color: COLORS.gold }}
      >
        {(payload[0].value as number).toFixed(1)}%
      </p>
    </div>
  );
}

function PieTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: { color: string; amount?: string };
  }>;
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div style={TOOLTIP_STYLE} className="px-3 py-2">
      <p
        className="text-[11px] font-display font-semibold mb-1"
        style={{ color: item.payload.color }}
      >
        {item.name}
      </p>
      <p
        className="text-sm font-mono font-bold tabular-nums"
        style={{ color: item.payload.color }}
      >
        {item.value}%
      </p>
      {item.payload.amount && (
        <p className="text-[11px] font-display text-muted-foreground mt-0.5">
          {item.payload.amount}
        </p>
      )}
    </div>
  );
}

// ── Skeleton helpers ───────────────────────────────────────────────────────────

function KpiSkeleton() {
  return <Skeleton className="h-32 rounded-xl bg-muted/30 animate-pulse" />;
}

function ChartSkeleton({ height = 220 }: { height?: number }) {
  return (
    <Skeleton
      className="rounded-lg bg-muted/30 animate-pulse w-full"
      style={{ height }}
    />
  );
}

const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f"];

function SectionSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {SKELETON_KEYS.slice(0, rows).map((k) => (
        <Skeleton
          key={`sk-${k}`}
          className="h-12 rounded-lg bg-muted/30 animate-pulse"
        />
      ))}
    </div>
  );
}

// ── Currency Allocation pills ─────────────────────────────────────────────────

function CurrencyAllocation({
  usd,
  eur,
  isk,
}: { usd: number; eur: number; isk: number }) {
  const total = usd + eur + isk;
  if (total === 0)
    return (
      <span className="text-sm text-muted-foreground font-display">—</span>
    );

  const pctUSD = Math.round((usd / total) * 100);
  const pctEUR = Math.round((eur / total) * 100);
  const pctISK = 100 - pctUSD - pctEUR;
  const pills = [
    { label: "USD", pct: pctUSD, color: COLORS.chartGold },
    { label: "EUR", pct: pctEUR, color: COLORS.chartGreen },
    { label: "ISK", pct: pctISK, color: COLORS.chartBlue },
  ];
  const maxPct = Math.max(pctUSD, pctEUR, pctISK);
  const fxLabel =
    maxPct >= 80
      ? "Low Exposure"
      : maxPct >= 55
        ? "Moderate Exposure"
        : "High Exposure";
  const fxColor =
    maxPct >= 80
      ? COLORS.positive
      : maxPct >= 55
        ? COLORS.warning
        : COLORS.negative;

  return (
    <div className="flex flex-col gap-2 w-full mt-1">
      <div className="flex gap-0.5 h-1.5 w-full rounded-full overflow-hidden">
        {pills.map((p) =>
          p.pct > 0 ? (
            <div
              key={p.label}
              style={{ width: `${p.pct}%`, background: p.color }}
              className="transition-smooth"
            />
          ) : null,
        )}
      </div>
      <div className="flex gap-3 flex-wrap">
        {pills.map((p) => (
          <span
            key={p.label}
            className="flex items-center gap-1.5 text-[10px] font-display font-semibold"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: p.color }}
            />
            <span style={{ color: p.color }}>{p.label}</span>
            <span className="text-muted-foreground">{p.pct}%</span>
          </span>
        ))}
      </div>
      <div
        className="flex items-center gap-1.5 mt-0.5 pt-1.5 border-t"
        style={{ borderColor: COLORS.goldBorder }}
      >
        <span className="text-[9px] font-display uppercase tracking-widest text-muted-foreground">
          FX Sensitivity
        </span>
        <span
          className="text-[10px] font-display font-semibold"
          style={{ color: fxColor }}
        >
          {fxLabel}
        </span>
      </div>
    </div>
  );
}

// ── Glass card ────────────────────────────────────────────────────────────────

function GlassCard({
  children,
  className = "",
  ocid,
}: { children: ReactNode; className?: string; ocid?: string }) {
  return (
    <div className={`glass-card p-5 ${className}`} data-ocid={ocid}>
      {children}
    </div>
  );
}

// ── Chart legend ──────────────────────────────────────────────────────────────

function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-[10px] font-display font-semibold">
      <span className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
      <span style={{ color: COLORS.tick }}>{label}</span>
    </span>
  );
}

// ── Distribution Summary mini-cards ───────────────────────────────────────────

interface DistSummaryItem {
  label: string;
  value: string;
  sub?: string;
  ocid: string;
}

function DistributionSummaryCard({ label, value, sub, ocid }: DistSummaryItem) {
  return (
    <div
      className="glass-card p-4 flex flex-col gap-1.5 border-l-2 transition-smooth"
      style={{ borderLeftColor: COLORS.gold }}
      data-ocid={ocid}
    >
      <span className="text-[10px] font-display uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <span className="text-xl font-mono font-bold tabular-nums text-gold leading-tight">
        {value}
      </span>
      {sub && (
        <span className="text-[11px] font-display text-muted-foreground">
          {sub}
        </span>
      )}
    </div>
  );
}

// ── Country Module Card ───────────────────────────────────────────────────────

function CountryCard({
  module,
  index,
}: { module: (typeof COUNTRY_MODULES)[number]; index: number }) {
  return (
    <Link
      to={module.path}
      className="glass-card p-5 flex flex-col gap-4 transition-smooth hover:border-opacity-60 group cursor-pointer"
      style={{ borderColor: `${module.accentColor}33` }}
      data-ocid={`country-module.item.${index + 1}`}
    >
      <div className="flex items-center justify-between">
        <span
          className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-display font-bold uppercase tracking-wider"
          style={{
            background: module.classColorSubtle,
            color: module.classColor,
            border: `1px solid ${module.classBorder}`,
          }}
        >
          {module.classification}
        </span>
        <span
          className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-display font-semibold"
          style={{ background: module.statusBg, color: module.statusColor }}
        >
          {module.status}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-3xl leading-none">{module.flag}</span>
        <div>
          <h3 className="text-base font-display font-bold text-foreground leading-tight">
            {module.fullName}
          </h3>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            {module.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1">
        <div>
          <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1">
            Portfolio Value
          </p>
          <p
            className="text-lg font-mono font-bold tabular-nums"
            style={{ color: module.accentColor }}
          >
            {module.portfolioValue}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1">
            Equity
          </p>
          <p className="text-lg font-mono font-bold tabular-nums text-foreground">
            {module.equity}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1">
            Currency
          </p>
          <p className="text-sm font-display font-semibold text-foreground">
            {module.currency}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1">
            Asset Role
          </p>
          <p className="text-[11px] font-display text-muted-foreground leading-tight">
            {module.classification}
          </p>
        </div>
      </div>

      <div
        className="flex items-center gap-1.5 pt-3 mt-auto border-t transition-smooth group-hover:gap-2.5"
        style={{ borderColor: `${module.accentColor}22` }}
      >
        <span
          className="text-[11px] font-display font-semibold"
          style={{ color: module.accentColor }}
        >
          View Details
        </span>
        <ArrowRight
          className="w-3.5 h-3.5 transition-smooth"
          style={{ color: module.accentColor }}
        />
      </div>
    </Link>
  );
}

// ── Pie chart with center label ───────────────────────────────────────────────

function DonutChart({
  data,
  centerLabel,
  centerSub,
}: {
  data: Array<{ name: string; value: number; color: string; amount?: string }>;
  centerLabel: string;
  centerSub: string;
}) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ height: 200 }}
    >
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<PieTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-sm font-mono font-bold text-foreground tabular-nums">
          {centerLabel}
        </span>
        <span className="text-[10px] font-display text-muted-foreground mt-0.5">
          {centerSub}
        </span>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export function DashboardPage() {
  const { t, formatCurrency } = useLocale();
  const { isInvestorModePreview } = useInvestorModeStore();
  const { data: metrics } = useMetrics();
  const { data: portfolio, isLoading: portfolioLoading } =
    usePortfolioMetrics();
  const { data: trend = [], isLoading: trendLoading } =
    useMonthlyRevenueTrend();
  const { data: occupancyTrend = [], isLoading: occupancyLoading } =
    useOccupancyTrend();
  const { data: revenueByProp = [], isLoading: revLoading } =
    useRevenueByProperty();

  const months = t.months as readonly string[];

  const chartData = [...trend]
    .sort(
      (a, b) =>
        Number(a.year) * 12 +
        Number(a.month) -
        (Number(b.year) * 12 + Number(b.month)),
    )
    .slice(-12)
    .map((tr) => ({
      name: months[Number(tr.month) - 1] ?? String(tr.month),
      revenue: Number(tr.revenue),
      netIncome: Math.round(Number(tr.revenue) * 0.7),
    }));

  const occupancyData = [...occupancyTrend]
    .sort((a, b) => a.year * 12 + a.month - (b.year * 12 + b.month))
    .slice(-12)
    .map((tr) => ({
      name: months[tr.month - 1] ?? String(tr.month),
      rate:
        tr.occupancyRate <= 1
          ? Number.parseFloat((tr.occupancyRate * 100).toFixed(1))
          : Number.parseFloat(tr.occupancyRate.toFixed(1)),
    }));

  const currAlloc = portfolio?.currencyAllocation ?? { usd: 0, eur: 0, isk: 0 };
  const cashFlowPositive = (portfolio?.monthlyNetCashFlow ?? 0) >= 0;

  const portfolioLtv = 43;
  const weightedYield = 7.8;
  const ytdDistributionsMock = "$92,000";
  const nextDistributionMock = "June 2026";

  return (
    <PageWrapper data-ocid="dashboard.page">
      <PageHeader
        title={t.dashboard.executiveSummary}
        subtitle={t.dashboard.investmentOS}
      />

      {/* Investor Mode banner */}
      {isInvestorModePreview && (
        <div
          className="flex items-center gap-3 px-5 py-3 rounded-lg border text-sm font-display font-semibold"
          style={{
            background: "oklch(0.65 0.15 85 / 0.08)",
            borderColor: "oklch(0.65 0.15 85 / 0.3)",
            color: "oklch(0.75 0.14 85)",
          }}
          data-ocid="dashboard.investor-mode-banner"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
          Investor View — showing portfolio summary as investors see it
        </div>
      )}

      {/* ── SECTION 1: Primary KPIs ── */}
      <section data-ocid="dashboard.primary-kpis.section">
        <SectionHeader title={t.dashboard.kpi.portfolioOverview} />
        <KpiGrid cols={5}>
          {portfolioLoading ? (
            ["k1", "k2", "k3", "k4", "k5"].map((k) => <KpiSkeleton key={k} />)
          ) : (
            <>
              <KpiCard
                label={t.dashboard.kpi.totalPortfolioValue}
                value={formatCurrency(portfolio?.totalPortfolioValue ?? 0)}
                icon={<Landmark className="w-4 h-4" />}
                accent
                trend="up"
                trendLabel={t.dashboard.kpi.marketValuation}
                data-ocid="kpi.portfolio-value"
              />
              <KpiCard
                label={t.dashboard.kpi.netAssetValue}
                value={formatCurrency(portfolio?.netAssetValue ?? 0)}
                icon={<Coins className="w-4 h-4" />}
                accent
                trend="up"
                trendLabel={t.dashboard.kpi.nav}
                data-ocid="kpi.nav"
              />
              <KpiCard
                label={t.dashboard.kpi.totalEquity}
                value={formatCurrency(portfolio?.totalEquity ?? 0)}
                icon={<TrendingUp className="w-4 h-4" />}
                trend="up"
                trendLabel={t.dashboard.kpi.portfolioEquity}
                data-ocid="kpi.equity"
              />
              <KpiCard
                label={t.dashboard.kpi.totalDebt}
                value={formatCurrency(portfolio?.totalDebt ?? 0)}
                icon={<TrendingDown className="w-4 h-4" />}
                trend="down"
                trendLabel={t.dashboard.kpi.outstandingDebt}
                data-ocid="kpi.debt"
              />
              <KpiCard
                label={t.dashboard.kpi.monthlyNetCashFlow}
                value={formatCurrency(portfolio?.monthlyNetCashFlow ?? 0)}
                icon={<Wallet className="w-4 h-4" />}
                trend={cashFlowPositive ? "up" : "down"}
                trendLabel={t.dashboard.kpi.thisMonth}
                data-ocid="kpi.cash-flow"
              />
            </>
          )}
        </KpiGrid>
      </section>

      {/* ── SECTION 1b: Portfolio Performance KPIs ── */}
      <section data-ocid="dashboard.secondary-kpis.section">
        <SectionHeader title="Portfolio Performance" />
        <KpiGrid cols={5}>
          {portfolioLoading ? (
            ["s1", "s2", "s3", "s4", "s5"].map((k) => <KpiSkeleton key={k} />)
          ) : (
            <>
              <KpiCard
                label={t.dashboard.kpi.ytdNetIncome}
                value={formatCurrency(portfolio?.ytdNetIncome ?? 0)}
                icon={<DollarSign className="w-4 h-4" />}
                trend="up"
                trendLabel={t.dashboard.kpi.yearToDate}
                data-ocid="kpi.ytd-income"
              />
              <KpiCard
                label={t.dashboard.kpi.occupancyRate}
                value={`${((metrics?.occupancyRate ?? 0) * 100).toFixed(1)}%`}
                icon={<Building2 className="w-4 h-4" />}
                trend="neutral"
                trendLabel={t.dashboard.kpi.portfolioOccupancy}
                data-ocid="kpi.occupancy"
              />
              {!isInvestorModePreview && (
                <KpiCard
                  label={t.dashboard.kpi.outstandingReceivables}
                  value={formatCurrency(metrics?.outstandingReceivables ?? 0n)}
                  icon={<AlertTriangle className="w-4 h-4" />}
                  trend={
                    (metrics?.outstandingReceivables ?? 0n) > 0n
                      ? "down"
                      : "neutral"
                  }
                  trendLabel={t.dashboard.kpi.pendingCollections}
                  data-ocid="kpi.receivables"
                />
              )}
              <KpiCard
                label={t.dashboard.kpi.avgPortfolioYield}
                value={`${(portfolio?.averagePortfolioYield ?? 0).toFixed(2)}%`}
                icon={<PercentCircle className="w-4 h-4" />}
                trend="up"
                trendLabel={t.dashboard.kpi.annualisedYield}
                data-ocid="kpi.yield"
              />
              {!isInvestorModePreview && (
                <div
                  className="glass-card stats-strip group"
                  data-ocid="kpi.currency-allocation"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="stats-strip-label">
                      {t.dashboard.kpi.currencyAllocation}
                    </span>
                    <span className="text-muted-foreground/40 group-hover:text-muted-foreground/60 transition-colors-fast">
                      <Globe className="w-4 h-4" />
                    </span>
                  </div>
                  <CurrencyAllocation
                    usd={currAlloc.usd}
                    eur={currAlloc.eur}
                    isk={currAlloc.isk}
                  />
                </div>
              )}
            </>
          )}
        </KpiGrid>
      </section>

      {/* ── SECTION 1c: Institutional KPIs ── */}
      <section data-ocid="dashboard.institutional-kpis.section">
        <SectionHeader title="Executive Summary" />
        <KpiGrid cols={4}>
          <KpiCard
            label="Portfolio Loan-to-Value"
            value={`${portfolioLtv}%`}
            icon={<PercentCircle className="w-4 h-4" />}
            trend="neutral"
            trendLabel="Portfolio LTV"
            data-ocid="kpi.portfolio-ltv"
          />
          <KpiCard
            label="Weighted Portfolio Yield"
            value={`${weightedYield}%`}
            icon={<TrendingUp className="w-4 h-4" />}
            trend="up"
            trendLabel="Weighted Portfolio Yield"
            data-ocid="kpi.weighted-yield"
          />
          <KpiCard
            label="YTD Distributions"
            value={ytdDistributionsMock}
            icon={<DollarSign className="w-4 h-4" />}
            trend="up"
            trendLabel="Year-to-Date"
            data-ocid="kpi.ytd-distributions"
          />
          <KpiCard
            label="Next Expected Distribution"
            value={nextDistributionMock}
            icon={<Calendar className="w-4 h-4" />}
            trend="neutral"
            trendLabel="Next Distribution"
            data-ocid="kpi.next-distribution"
          />
        </KpiGrid>
      </section>

      {/* ── SECTION 2: Country Portfolio Overview ── */}
      <section data-ocid="dashboard.country-portfolio.section">
        <SectionHeader
          title="Country Portfolio Overview"
          subtitle="Three-country investment architecture — click a module to drill down"
        />

        {/* Total portfolio banner */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-xl mb-5 border"
          style={{
            background: COLORS.goldSubtle,
            borderColor: COLORS.goldBorder,
          }}
          data-ocid="country-portfolio.banner"
        >
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-gold shrink-0" />
            <div>
              <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground">
                Total Portfolio — 3 Countries
              </p>
              <p className="text-xl font-mono font-bold text-gold tabular-nums mt-0.5">
                $2,005,000
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            <div className="text-center">
              <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground">
                Total Equity
              </p>
              <p className="text-base font-mono font-bold text-foreground tabular-nums">
                $1,160,000
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground">
                Countries
              </p>
              <p className="text-base font-mono font-bold text-foreground tabular-nums">
                3
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground">
                Currencies
              </p>
              <p className="text-base font-display font-bold text-foreground">
                ISK · USD · EUR
              </p>
            </div>
          </div>
        </div>

        {/* Country cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          data-ocid="country-portfolio.cards"
        >
          {COUNTRY_MODULES.map((module, i) => (
            <CountryCard key={module.name} module={module} index={i} />
          ))}
        </div>
      </section>

      {/* ── SECTION 3: Portfolio Exposure Charts ── */}
      <section data-ocid="dashboard.portfolio-exposure.section">
        <SectionHeader
          title="Portfolio Exposure"
          subtitle="Country and currency allocation by value"
        />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {/* Country allocation donut */}
          <GlassCard ocid="country-allocation-chart">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs font-display font-bold uppercase tracking-widest text-foreground">
                  Country Allocation
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Portfolio exposure by geography
                </p>
              </div>
              <span className="text-muted-foreground/40">
                <Globe className="w-4 h-4" />
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-shrink-0 w-full sm:w-auto">
                <DonutChart
                  data={COUNTRY_DONUT_DATA}
                  centerLabel="$2.0M"
                  centerSub="Total"
                />
              </div>
              <div className="flex flex-col gap-3 w-full">
                {COUNTRY_DONUT_DATA.map((d) => (
                  <div
                    key={d.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                        style={{ background: d.color }}
                      />
                      <span className="text-sm font-display text-foreground">
                        {d.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-1.5 rounded-full bg-muted/30 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${d.value}%`, background: d.color }}
                        />
                      </div>
                      <span
                        className="text-sm font-mono font-bold tabular-nums w-8 text-right"
                        style={{ color: d.color }}
                      >
                        {d.value}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Currency allocation donut */}
          <GlassCard ocid="currency-allocation-chart">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-xs font-display font-bold uppercase tracking-widest text-foreground">
                  Currency Allocation
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Multi-currency exposure — ISK · USD · EUR
                </p>
              </div>
              <span className="text-muted-foreground/40">
                <DollarSign className="w-4 h-4" />
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-shrink-0 w-full sm:w-auto">
                <DonutChart
                  data={CURRENCY_DONUT_DATA}
                  centerLabel="3 FX"
                  centerSub="Currencies"
                />
              </div>
              <div className="flex flex-col gap-3 w-full">
                {CURRENCY_DONUT_DATA.map((d) => (
                  <div
                    key={d.name}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                        style={{ background: d.color }}
                      />
                      <span className="text-sm font-display text-foreground">
                        {d.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-muted-foreground hidden sm:block">
                        {d.amount}
                      </span>
                      <div className="w-16 h-1.5 rounded-full bg-muted/30 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${d.value}%`, background: d.color }}
                        />
                      </div>
                      <span
                        className="text-sm font-mono font-bold tabular-nums w-8 text-right"
                        style={{ color: d.color }}
                      >
                        {d.value}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* ── SECTION 4: Asset Role Classification ── */}
      <section data-ocid="dashboard.asset-roles.section">
        <SectionHeader
          title="Asset Role Classification"
          subtitle="Portfolio strategy by asset type"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ASSET_ROLES.map((role) => (
            <div
              key={role.title}
              className="glass-card p-5 flex flex-col gap-3 transition-smooth"
              style={{ borderColor: role.borderColor }}
              data-ocid={role.ocid}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: role.colorSubtle, color: role.color }}
                >
                  {role.icon}
                </div>
                <div>
                  <p className="text-sm font-display font-bold text-foreground">
                    {role.title}
                  </p>
                  <p className="text-[11px] font-display text-muted-foreground">
                    {role.subtitle}
                  </p>
                </div>
              </div>
              <div>
                <p
                  className="text-xl font-mono font-bold tabular-nums"
                  style={{ color: role.color }}
                >
                  {role.value}
                </p>
                <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground mt-0.5">
                  {role.pct} of portfolio
                </p>
              </div>
              <p className="text-[11px] font-display text-muted-foreground leading-relaxed">
                {role.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 5: Performance Charts ── */}
      <section data-ocid="dashboard.charts.section">
        <SectionHeader title={t.dashboard.charts.performanceTrends} />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {/* Gross Income vs NOI */}
          <GlassCard ocid="revenue-trend-chart">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs font-display font-bold uppercase tracking-widest text-foreground">
                  {t.dashboard.charts.revenueVsNetIncome}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {t.dashboard.charts.twelveMonthTrend}
                </p>
              </div>
              <span className="text-muted-foreground/40">
                <BarChart3 className="w-4 h-4" />
              </span>
            </div>
            {trendLoading ? (
              <ChartSkeleton height={220} />
            ) : chartData.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[220px] gap-3">
                <BarChart3 className="w-10 h-10 text-muted-foreground/20" />
                <p className="text-sm text-muted-foreground font-display">
                  {t.dashboard.charts.noRevenueData}
                </p>
              </div>
            ) : (
              <>
                <div className="flex gap-4 mb-4">
                  <LegendItem color={COLORS.chartBlue} label="Gross Income" />
                  <LegendItem
                    color={COLORS.chartGreen}
                    label="Net Operating Income (NOI)"
                  />
                </div>
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart
                    data={chartData}
                    margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
                    barGap={2}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={COLORS.borderGrid}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)",
                      }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) =>
                        v >= 1_000_000
                          ? `${(v / 1_000_000).toFixed(1)}M`
                          : v >= 1_000
                            ? `${(v / 1_000).toFixed(0)}K`
                            : String(v)
                      }
                      width={52}
                    />
                    <Tooltip
                      content={
                        <RevenueTooltip
                          formatCurrency={(v) =>
                            formatCurrency(
                              typeof v === "number" ? BigInt(v) : v,
                            )
                          }
                          grossLabel="Gross Income"
                          netLabel="Net Operating Income (NOI)"
                        />
                      }
                      cursor={{ fill: "oklch(0.675 0.115 62 / 0.05)" }}
                    />
                    <Bar
                      dataKey="revenue"
                      radius={[3, 3, 0, 0]}
                      maxBarSize={16}
                    >
                      {chartData.map((entry, i) => (
                        <Cell
                          key={entry.name}
                          fill={
                            i === chartData.length - 1
                              ? COLORS.chartGold
                              : COLORS.chartBlue
                          }
                        />
                      ))}
                    </Bar>
                    <Bar
                      dataKey="netIncome"
                      radius={[3, 3, 0, 0]}
                      maxBarSize={16}
                      fill={COLORS.chartGreen}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </>
            )}
          </GlassCard>

          {/* Occupancy Trend */}
          <GlassCard ocid="occupancy-trend-chart">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs font-display font-bold uppercase tracking-widest text-foreground">
                  {t.dashboard.charts.occupancyTrend}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {t.dashboard.charts.twelveMonthRolling}
                </p>
              </div>
              <span className="text-muted-foreground/40">
                <TrendingUp className="w-4 h-4" />
              </span>
            </div>
            {occupancyLoading ? (
              <ChartSkeleton height={220} />
            ) : occupancyData.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[220px] gap-3">
                <Building2 className="w-10 h-10 text-muted-foreground/20" />
                <p className="text-sm text-muted-foreground font-display">
                  {t.dashboard.noOccupancyData}
                </p>
              </div>
            ) : (
              <div className="py-2">
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart
                    data={occupancyData}
                    margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="occupancyGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor={COLORS.chartGold}
                          stopOpacity={0.22}
                        />
                        <stop
                          offset="95%"
                          stopColor={COLORS.chartGold}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={COLORS.borderGrid}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      ticks={[0, 25, 50, 75, 100]}
                      tick={{
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)",
                      }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) => `${v}%`}
                      width={42}
                    />
                    <Tooltip
                      content={<OccupancyTooltip />}
                      cursor={{
                        stroke: COLORS.chartGold,
                        strokeWidth: 1,
                        strokeDasharray: "3 3",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="rate"
                      stroke={COLORS.chartGold}
                      strokeWidth={2}
                      fill="url(#occupancyGrad)"
                      dot={false}
                      activeDot={{
                        r: 4,
                        fill: COLORS.chartGold,
                        strokeWidth: 0,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </GlassCard>
        </div>
      </section>

      {/* ── SECTION 6: Distribution Summary ── */}
      <section data-ocid="dashboard.distribution-summary.section">
        <SectionHeader title="Distribution Summary" />
        <KpiGrid cols={4}>
          <DistributionSummaryCard
            label="Last Distribution"
            value="$24,500"
            sub="Mar 2025"
            ocid="dist-summary.last"
          />
          <DistributionSummaryCard
            label="Next Distribution"
            value="Jun 2026"
            sub="Projected date"
            ocid="dist-summary.next"
          />
          <DistributionSummaryCard
            label="YTD Distributions"
            value="$92,000"
            sub="Year to date"
            ocid="dist-summary.ytd"
          />
          <DistributionSummaryCard
            label="Pending Distributions"
            value="$18,200"
            sub="Awaiting approval"
            ocid="dist-summary.pending"
          />
        </KpiGrid>
      </section>

      {/* ── Income by Asset (hide in investor mode) ── */}
      {!isInvestorModePreview && (
        <section data-ocid="revenue-by-property">
          <SectionHeader
            title={t.dashboard.charts.incomeByAsset}
            subtitle={t.dashboard.charts.yearToDateRevenue}
          />
          <GlassCard>
            {revLoading ? (
              <SectionSkeleton rows={4} />
            ) : revenueByProp.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-12 gap-3"
                data-ocid="revenue-by-property.empty_state"
              >
                <Building2 className="w-10 h-10 text-muted-foreground/20" />
                <p className="text-sm text-muted-foreground font-display">
                  {t.dashboard.charts.noRevenueData}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <ResponsiveContainer
                  width="100%"
                  height={Math.max(180, revenueByProp.length * 40)}
                >
                  <BarChart
                    layout="vertical"
                    data={[...revenueByProp]
                      .sort((a, b) => Number(b.revenue) - Number(a.revenue))
                      .map((r) => ({
                        name: r.propertyName,
                        revenue: Number(r.revenue),
                      }))}
                    margin={{ top: 0, right: 12, bottom: 0, left: 8 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={COLORS.borderGrid}
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      tick={{
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)",
                      }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v: number) =>
                        v >= 1_000_000
                          ? `${(v / 1_000_000).toFixed(1)}M`
                          : v >= 1_000
                            ? `${(v / 1_000).toFixed(0)}K`
                            : String(v)
                      }
                    />
                    <YAxis
                      dataKey="name"
                      type="category"
                      tick={{
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)",
                      }}
                      axisLine={false}
                      tickLine={false}
                      width={110}
                    />
                    <Tooltip
                      cursor={{ fill: "oklch(0.675 0.115 62 / 0.04)" }}
                      formatter={(v: number) => [
                        formatCurrency(BigInt(Math.round(v))),
                        "Gross Income",
                      ]}
                      contentStyle={TOOLTIP_STYLE}
                    />
                    <Bar
                      dataKey="revenue"
                      radius={[0, 4, 4, 0]}
                      maxBarSize={20}
                      fill={COLORS.chartGold}
                    />
                  </BarChart>
                </ResponsiveContainer>

                <div
                  className="space-y-4 overflow-y-auto max-h-[280px] pr-1"
                  data-ocid="revenue-property-list"
                >
                  {[...revenueByProp]
                    .sort((a, b) => Number(b.revenue) - Number(a.revenue))
                    .map((r, idx) => {
                      const maxRev = Math.max(
                        ...revenueByProp.map((x) => Number(x.revenue)),
                      );
                      const pct =
                        maxRev > 0 ? (Number(r.revenue) / maxRev) * 100 : 0;
                      return (
                        <div
                          key={r.propertyId.toString()}
                          data-ocid={`revenue-property.item.${idx + 1}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-display text-foreground truncate max-w-[180px]">
                              {r.propertyName}
                            </span>
                            <span className="text-xs font-mono text-gold tabular-nums shrink-0 ml-3">
                              {formatCurrency(r.revenue)}
                            </span>
                          </div>
                          <div className="progress-gold">
                            <div
                              className="progress-gold-fill"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </GlassCard>
        </section>
      )}
    </PageWrapper>
  );
}
