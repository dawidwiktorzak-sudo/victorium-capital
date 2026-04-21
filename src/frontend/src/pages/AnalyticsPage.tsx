import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import {
  useGeographicExposure,
  usePortfolioMetrics,
} from "../hooks/useBackend";
import { CHART_HEX, COLORS } from "../lib/colorConstants";
import type { GeographicExposure } from "../types";

// ── Design tokens ─────────────────────────────────────────────────────────────
const GOLD = COLORS.chartGold;
const GOLD_DIM = COLORS.goldDim;
const GOLD_ALPHA_30 = "oklch(0.675 0.115 62 / 0.30)";
const DIVIDER = COLORS.borderDivider;

// ── Country config ─────────────────────────────────────────────────────────────
const COUNTRY_CONFIG: Record<
  string,
  { flag: string; accent: string; label: string; link?: string }
> = {
  Iceland: {
    flag: "🇮🇸",
    accent: COLORS.neutral,
    label: "ISK · Reykjavik",
    link: "/portfolio/iceland",
  },
  Panama: {
    flag: "🇵🇦",
    accent: COLORS.positive,
    label: "USD · Panama City",
    link: "/portfolio/panama",
  },
  Portugal: {
    flag: "🇵🇹",
    accent: COLORS.gold,
    label: "EUR · Madeira / Lisbon",
    link: "/portfolio/madeira",
  },
  Madeira: {
    flag: "🇵🇹",
    accent: COLORS.gold,
    label: "EUR · Madeira",
    link: "/portfolio/madeira",
  },
};

function fallbackConfig(country: string) {
  return (
    COUNTRY_CONFIG[country] ?? {
      flag: "🌍",
      accent: COLORS.neutral,
      label: country,
    }
  );
}

// ── Scenario mock data ─────────────────────────────────────────────────────────
const SCENARIOS = [
  {
    id: "base",
    label: "Base Case",
    description:
      "Stable occupancy, moderate appreciation, no major disruptions.",
    cashFlow: 142_000,
    fiveYearReturn: 8.5,
    valuation5yr: 2_980_000,
    color: CHART_HEX.gold,
    borderColor: "rgba(196,168,74,0.35)",
    assumptions: [
      "5% annual property appreciation",
      "88% avg occupancy maintained",
    ],
  },
  {
    id: "conservative",
    label: "Conservative",
    description: "Slower appreciation, tighter financing conditions.",
    cashFlow: 87_000,
    fiveYearReturn: 5.2,
    valuation5yr: 2_540_000,
    color: CHART_HEX.blue,
    borderColor: "rgba(74,127,196,0.30)",
    assumptions: [
      "3% annual appreciation",
      "78% occupancy due to market softness",
    ],
  },
  {
    id: "optimistic",
    label: "Optimistic",
    description: "Strong market, full occupancy, accelerated exits.",
    cashFlow: 224_000,
    fiveYearReturn: 13.4,
    valuation5yr: 3_620_000,
    color: CHART_HEX.green,
    borderColor: "rgba(74,196,117,0.30)",
    assumptions: ["8% annual appreciation", "95%+ occupancy across portfolio"],
  },
  {
    id: "stress",
    label: "Stress Test",
    description:
      "Macro shock scenario — rate hikes, vacancy spike, FX headwinds.",
    cashFlow: -35_000,
    fiveYearReturn: -2.1,
    valuation5yr: 1_950_000,
    color: CHART_HEX.red,
    borderColor: "rgba(196,74,74,0.30)",
    assumptions: [
      "Valuations down 15% by Year 2",
      "Occupancy drops to 62% in Year 1",
    ],
  },
] as const;

// ── 5-year projection data ─────────────────────────────────────────────────────
const BASE_VALUE = 2_280_000;
const PROJECTION_DATA = [1, 2, 3, 4, 5].map((yr) => ({
  year: `Year ${yr}`,
  base: Math.round(BASE_VALUE * (1 + 0.085) ** yr),
  conservative: Math.round(BASE_VALUE * (1 + 0.052) ** yr),
  optimistic: Math.round(BASE_VALUE * (1 + 0.134) ** yr),
  stress: Math.round(
    BASE_VALUE * (yr <= 2 ? -0.05 : 0.015) * yr +
      BASE_VALUE * (yr <= 2 ? 0.85 : 0.92),
  ),
}));

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmtM(n: number) {
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (Math.abs(n) >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n.toLocaleString("en-US")}`;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function CountryCard({
  item,
  index,
}: { item: GeographicExposure; index: number }) {
  const cfg = fallbackConfig(item.country);

  const CardContent = (
    <div
      className="rounded-2xl p-6 flex flex-col gap-5 transition-all duration-300 hover:scale-[1.015] glass-card h-full"
      style={{
        borderLeft: `3px solid ${cfg.accent}`,
      }}
      data-ocid={`analytics.exposure.item.${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{cfg.flag}</span>
          <div>
            <p className="font-display font-black text-base text-foreground leading-none">
              {item.country}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {cfg.label}
            </p>
          </div>
        </div>
        <span
          className="text-[10px] font-display font-bold px-2.5 py-1 rounded-full tracking-wider"
          style={{ background: `${cfg.accent}18`, color: cfg.accent }}
        >
          {item.currency}
        </span>
      </div>

      {/* Portfolio allocation */}
      <div>
        <div className="flex items-end justify-between mb-2">
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
            Portfolio Allocation
          </span>
          <span
            className="font-display font-black text-2xl"
            style={{ color: cfg.accent }}
          >
            {item.portfolioValuePercent.toFixed(1)}%
          </span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden bg-muted/40">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${Math.min(item.portfolioValuePercent, 100)}%`,
              background: cfg.accent,
            }}
          />
        </div>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 gap-3 pt-4"
        style={{ borderTop: `1px solid ${DIVIDER}` }}
      >
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            Annual Income
          </p>
          <p className="font-display font-bold text-sm text-gold">
            {fmtM(item.income)}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
            Equity Value
          </p>
          <p className="font-display font-bold text-sm text-foreground">
            {fmtM(item.equity)}
          </p>
        </div>
      </div>

      {/* View Details link — only shown when there's a link */}
      {cfg.link && (
        <div className="pt-1">
          <span className="text-xs font-display font-semibold text-gold hover:underline flex items-center gap-1">
            View {item.country} Module →
          </span>
        </div>
      )}
    </div>
  );

  // If there's a module link, wrap in a Link
  if (cfg.link) {
    return (
      <Link
        to={cfg.link as "/portfolio/iceland"}
        className="block focus-visible:outline-2 focus-visible:outline-primary/60 focus-visible:outline-offset-2 rounded-2xl"
      >
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}

function CurrencyExposureBar({ data }: { data: GeographicExposure[] }) {
  const totals: Record<string, number> = {};
  for (const d of data) {
    totals[d.currency] = (totals[d.currency] ?? 0) + d.portfolioValuePercent;
  }
  const total = Object.values(totals).reduce((a, b) => a + b, 0) || 100;
  const currencies = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  const CURRENCY_COLORS: Record<string, string> = {
    ISK: CHART_HEX.blue,
    USD: CHART_HEX.green,
    EUR: CHART_HEX.gold,
  };

  const PIE_DATA = currencies.map(([cur, val]) => ({
    name: cur,
    value: val,
    color: CURRENCY_COLORS[cur] ?? CHART_HEX.blue,
  }));

  return (
    <div
      className="rounded-2xl p-6 glass-card"
      data-ocid="analytics.currency.panel"
    >
      <p
        className="font-display font-bold text-xs uppercase tracking-[0.18em] mb-6"
        style={{ color: GOLD_DIM }}
      >
        Currency Exposure
      </p>

      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Pie chart */}
        <div className="w-44 h-44 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PIE_DATA}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {PIE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: COLORS.bgSurfaceHi,
                  border: `1px solid ${GOLD_ALPHA_30}`,
                  borderRadius: 8,
                  fontSize: 11,
                }}
                formatter={(val: number) =>
                  [`${val.toFixed(1)}%`, "Allocation"] as [string, string]
                }
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Horizontal bar breakdown */}
        <div className="flex-1 w-full space-y-4">
          {currencies.map(([cur, val]) => {
            const p = (val / total) * 100;
            const color = CURRENCY_COLORS[cur] ?? CHART_HEX.blue;
            return (
              <div key={cur}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: color }}
                    />
                    <span className="font-display font-bold text-xs text-foreground">
                      {cur}
                    </span>
                  </div>
                  <span
                    className="font-display font-bold text-xs"
                    style={{ color }}
                  >
                    {p.toFixed(1)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-muted/40">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${p}%`, background: color }}
                  />
                </div>
              </div>
            );
          })}

          {/* Summary totals */}
          <div
            className="grid grid-cols-3 gap-3 pt-4"
            style={{ borderTop: `1px solid ${DIVIDER}` }}
          >
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                Total Income
              </p>
              <p
                className="font-display font-bold text-sm"
                style={{ color: GOLD }}
              >
                {fmtM(data.reduce((a, d) => a + d.income, 0))}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                Total Equity
              </p>
              <p className="font-display font-bold text-sm text-foreground">
                {fmtM(data.reduce((a, d) => a + d.equity, 0))}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                Countries
              </p>
              <p className="font-display font-bold text-sm text-foreground">
                {data.length}
              </p>
            </div>
          </div>

          {/* FX Sensitivity Indicator */}
          <div
            className="pt-4 mt-1"
            style={{ borderTop: `1px solid ${DIVIDER}` }}
          >
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-display font-bold">
                FX Sensitivity
              </p>
              <span
                className="text-xs font-display font-semibold rounded-full px-3 py-1 badge-gold"
                data-ocid="analytics.fx-sensitivity.badge"
              >
                Moderate Exposure
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-2 leading-relaxed">
              Multi-currency exposure across USD, EUR &amp; ISK reflects an
              international investment strategy with moderate FX volatility.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScenarioCard({
  scenario,
  active,
}: { scenario: (typeof SCENARIOS)[number]; active: boolean }) {
  const positive = scenario.cashFlow >= 0;
  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:scale-[1.015] glass-card"
      style={{
        borderColor: scenario.borderColor,
        boxShadow: active
          ? "0 0 24px oklch(0 0 0 / 0.3)"
          : "0 2px 8px oklch(0 0 0 / 0.2)",
      }}
      data-ocid={`analytics.scenario.${scenario.id}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className="text-[9px] font-display font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
              style={{
                background: `${scenario.color}18`,
                color: scenario.color,
                border: `1px solid ${scenario.color}30`,
              }}
            >
              {scenario.label}
            </span>
            {active && (
              <span className="badge-gold text-[9px] px-2 py-0.5">Base</span>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
            {scenario.description}
          </p>
        </div>
      </div>

      {/* Main metric */}
      <div>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
          5-Year Projected Return
        </p>
        <p
          className="font-display font-black text-3xl leading-none"
          style={{ color: scenario.color }}
        >
          {scenario.fiveYearReturn > 0 ? "+" : ""}
          {scenario.fiveYearReturn.toFixed(1)}%
        </p>
      </div>

      {/* Stats */}
      <div
        className="grid grid-cols-2 gap-3 pt-3"
        style={{ borderTop: `1px solid ${DIVIDER}` }}
      >
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
            Annual Cash Flow
          </p>
          <p
            className="font-display font-bold text-sm"
            style={{
              color: positive ? CHART_HEX.green : CHART_HEX.red,
            }}
          >
            {positive ? "+" : ""}
            {fmtM(scenario.cashFlow)}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
            Portfolio in 5yr
          </p>
          <p className="font-display font-bold text-sm text-foreground">
            {fmtM(scenario.valuation5yr)}
          </p>
        </div>
      </div>

      {/* Key assumptions */}
      <div>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-2">
          Key Assumptions
        </p>
        <ul className="space-y-1">
          {scenario.assumptions.map((a) => (
            <li key={a} className="flex items-start gap-1.5">
              <span
                className="w-1 h-1 rounded-full flex-shrink-0"
                style={{ background: scenario.color, marginTop: 5 }}
              />
              <span className="text-[11px] text-muted-foreground leading-relaxed">
                {a}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ScenarioChart() {
  return (
    <div
      className="rounded-2xl p-6 glass-card"
      data-ocid="analytics.scenario.chart"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-display font-bold text-sm text-foreground">
            5-Year Portfolio Projection
          </p>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            All figures are forward-looking projections — not guaranteed returns
          </p>
        </div>
        <span className="badge-gold">Projection</span>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart
          data={PROJECTION_DATA}
          margin={{ top: 5, right: 20, bottom: 5, left: 10 }}
        >
          <XAxis
            dataKey="year"
            tick={{
              fill: COLORS.tick,
              fontSize: 11,
              fontFamily: "General Sans",
            }}
            axisLine={{ stroke: COLORS.borderDivider }}
            tickLine={false}
          />
          <YAxis
            tick={{
              fill: COLORS.tick,
              fontSize: 11,
              fontFamily: "General Sans",
            }}
            tickFormatter={(v) => `$${(v / 1_000_000).toFixed(1)}M`}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip
            contentStyle={{
              background: COLORS.bgSurfaceHi,
              border: `1px solid ${GOLD_ALPHA_30}`,
              borderRadius: 10,
              fontSize: 11,
              fontFamily: "General Sans",
            }}
            formatter={(val: number, name: string) => [
              `$${(val / 1_000_000).toFixed(2)}M`,
              name.charAt(0).toUpperCase() + name.slice(1),
            ]}
            labelStyle={{ color: GOLD, fontWeight: 700, marginBottom: 4 }}
          />
          <Legend
            iconType="circle"
            iconSize={7}
            wrapperStyle={{
              fontSize: 11,
              fontFamily: "General Sans",
              paddingTop: 16,
            }}
            formatter={(value) => (
              <span style={{ color: COLORS.tick }}>
                {value.charAt(0).toUpperCase() + value.slice(1)}
              </span>
            )}
          />
          <Line
            type="monotone"
            dataKey="optimistic"
            stroke={CHART_HEX.green}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: CHART_HEX.green }}
          />
          <Line
            type="monotone"
            dataKey="base"
            stroke={CHART_HEX.gold}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: CHART_HEX.gold }}
          />
          <Line
            type="monotone"
            dataKey="conservative"
            stroke={CHART_HEX.blue}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: CHART_HEX.blue }}
          />
          <Line
            type="monotone"
            dataKey="stress"
            stroke={CHART_HEX.red}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: CHART_HEX.red }}
            strokeDasharray="4 3"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Loading skeleton ──────────────────────────────────────────────────────────
function ExposureSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((k) => (
          <Skeleton key={k} className="h-52 rounded-2xl bg-muted/40" />
        ))}
      </div>
      <Skeleton className="h-56 rounded-2xl bg-muted/40" />
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────
export function AnalyticsPage() {
  const { data: exposure, isLoading } = useGeographicExposure();
  const { data: portfolio } = usePortfolioMetrics();

  // Fallback mock data so the page is never empty
  const exposureData: GeographicExposure[] =
    exposure && exposure.length > 0
      ? exposure
      : [
          {
            country: "Iceland",
            portfolioValuePercent: 42,
            income: 185_000,
            equity: 1_240_000,
            currency: "ISK",
          },
          {
            country: "Panama",
            portfolioValuePercent: 35,
            income: 154_000,
            equity: 980_000,
            currency: "USD",
          },
          {
            country: "Portugal",
            portfolioValuePercent: 23,
            income: 98_000,
            equity: 680_000,
            currency: "EUR",
          },
        ];

  const totalPortfolioValue =
    portfolio?.totalPortfolioValue ??
    exposureData.reduce((a, d) => a + d.equity, 0) * 1.8;

  return (
    <PageWrapper data-ocid="analytics.page">
      {/* Page header */}
      <SectionHeader
        title="Analytics & Exposure"
        subtitle="Geographic portfolio exposure and scenario forecasting — Iceland · Panama · Portugal / Madeira"
      />

      {/* ── SECTION 1: Geographic Exposure ──────────────────────────────── */}
      <section data-ocid="analytics.exposure.section">
        <SectionHeader title="Geographic Exposure" className="mb-5" />

        {isLoading ? (
          <ExposureSkeleton />
        ) : (
          <div className="space-y-4">
            {/* Total portfolio value banner */}
            <div
              className="rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 glass-card"
              style={{
                borderColor: GOLD_ALPHA_30,
              }}
            >
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
                  Total Portfolio Value
                </p>
                <p
                  className="font-display font-black text-3xl"
                  style={{ color: GOLD }}
                >
                  {fmtM(totalPortfolioValue)}
                </p>
              </div>
              <div className="flex items-center gap-8">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
                    Markets
                  </p>
                  <p className="font-display font-bold text-lg text-foreground">
                    {exposureData.length}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
                    Currencies
                  </p>
                  <p className="font-display font-bold text-lg text-foreground">
                    {[...new Set(exposureData.map((d) => d.currency))].join(
                      " · ",
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">
                    Annual Income
                  </p>
                  <p
                    className="font-display font-bold text-lg"
                    style={{ color: GOLD }}
                  >
                    {fmtM(exposureData.reduce((a, d) => a + d.income, 0))}
                  </p>
                </div>
              </div>
            </div>

            {/* Country cards — each links to its module */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {exposureData.map((item, i) => (
                <CountryCard key={item.country} item={item} index={i} />
              ))}
            </div>

            {/* Currency exposure */}
            <CurrencyExposureBar data={exposureData} />
          </div>
        )}
      </section>

      {/* ── SECTION 2: Scenario Analysis ────────────────────────────────── */}
      <section data-ocid="analytics.scenarios.section">
        <SectionHeader
          title="Scenario Analysis & Forecasting"
          actions={
            <span
              className="text-[9px] font-display font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{
                background: "oklch(0.52 0.22 22 / 0.10)",
                color: CHART_HEX.red,
                border: "1px solid oklch(0.52 0.22 22 / 0.25)",
              }}
            >
              Illustrative Only
            </span>
          }
        />

        {/* 4 scenario cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {SCENARIOS.map((scenario) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              active={scenario.id === "base"}
            />
          ))}
        </div>

        {/* Projection line chart */}
        <ScenarioChart />

        {/* Disclaimer */}
        <p
          className="text-[10px] text-muted-foreground mt-4 leading-relaxed"
          style={{
            borderLeft: `2px solid ${GOLD_ALPHA_30}`,
            paddingLeft: 12,
          }}
        >
          All projections are illustrative only and based on modeled
          assumptions. Past performance does not guarantee future results. This
          is not financial advice. Victorium Capital provides these scenarios
          for internal planning purposes only.
        </p>
      </section>
    </PageWrapper>
  );
}
