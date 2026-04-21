import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Building2,
  DollarSign,
  Home,
  Leaf,
  RefreshCw,
  TrendingUp,
  Zap,
} from "lucide-react";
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
import { KpiCard } from "../components/KpiCard";
import { KpiGrid } from "../components/KpiGrid";
import { PageHeader } from "../components/PageHeader";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import { CHART_HEX, COLORS, TOOLTIP_STYLE } from "../lib/colorConstants";

// ── Shared sub-components ─────────────────────────────────────────────────────

interface ProgressRowProps {
  label: string;
  pct: number;
  status: "done" | "progress" | "pending";
}

function ProgressRow({ label, pct, status }: ProgressRowProps) {
  const statusColors = {
    done: { bg: COLORS.positiveSubtle, color: COLORS.positive, label: "Done" },
    progress: {
      bg: COLORS.warningSubtle,
      color: COLORS.warning,
      label: "In Progress",
    },
    pending: {
      bg: "oklch(0.55 0 0 / 0.15)",
      color: COLORS.secondary,
      label: "Not Started",
    },
  };
  const sc = statusColors[status];
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12px] font-display text-foreground">
          {label}
        </span>
        <span
          className="text-[10px] font-display font-bold px-2 py-0.5 rounded shrink-0"
          style={{ background: sc.bg, color: sc.color }}
        >
          {sc.label}
        </span>
      </div>
      <div className="progress-gold">
        <div className="progress-gold-fill" style={{ width: `${pct}%` }} />
      </div>
      <p
        className="text-right text-[10px] font-mono tabular-nums"
        style={{ color: COLORS.goldDim }}
      >
        {pct}%
      </p>
    </div>
  );
}

interface RowItemProps {
  label: string;
  value: string;
  color?: string;
  bold?: boolean;
}

function RowItem({ label, value, color, bold }: RowItemProps) {
  return (
    <div className="flex justify-between items-center border-b border-border/10 pb-2 last:border-0 last:pb-0">
      <span className="text-[12px] font-display text-muted-foreground">
        {label}
      </span>
      <span
        className={`text-[13px] font-display tabular-nums ${bold ? "font-bold" : "font-semibold"}`}
        style={{ color: color ?? "oklch(var(--foreground))" }}
      >
        {value}
      </span>
    </div>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const MILESTONES: {
  label: string;
  pct: number;
  status: ProgressRowProps["status"];
}[] = [
  { label: "Planning & Permits", pct: 100, status: "done" },
  { label: "Structural Work", pct: 100, status: "done" },
  { label: "Plumbing & Electrical", pct: 100, status: "done" },
  { label: "Interior Finishing", pct: 65, status: "progress" },
  { label: "Furniture & Setup", pct: 0, status: "pending" },
  { label: "STR Licensing", pct: 0, status: "pending" },
];

const UNITS = [
  {
    id: "Owner Unit",
    size: "N/A",
    beds: "—",
    occupancy: "N/A",
    adr: "—",
    revenue: "—",
    costs: "—",
    noi: "—",
    status: "Owner",
    isOwner: true,
  },
  {
    id: "Apartment 1",
    size: "42 m²",
    beds: "1BR",
    occupancy: "75%",
    adr: "$95",
    revenue: "$2,137/mo",
    costs: "$680/mo",
    noi: "$1,457/mo",
    status: "STR",
    isOwner: false,
  },
  {
    id: "Apartment 2",
    size: "38 m²",
    beds: "1BR",
    occupancy: "75%",
    adr: "$95",
    revenue: "$2,137/mo",
    costs: "$680/mo",
    noi: "$1,457/mo",
    status: "STR",
    isOwner: false,
  },
  {
    id: "Apartment 3",
    size: "58 m²",
    beds: "2BR",
    occupancy: "75%",
    adr: "$130",
    revenue: "$2,925/mo",
    costs: "$680/mo",
    noi: "$2,245/mo",
    status: "STR",
    isOwner: false,
  },
];

const EXPENSES = [
  { label: "Utilities", value: "$280" },
  { label: "Cleaning", value: "$420" },
  { label: "Maintenance", value: "$180" },
  { label: "Property Tax (IMI)", value: "$95" },
  { label: "Insurance", value: "$145" },
  { label: "Platform Commissions (Airbnb/Booking 15%)", value: "$885" },
  { label: "Management Fee (10%)", value: "$590" },
];

const SEASONALITY_DATA = [
  { month: "Jan", revenue: 2800 },
  { month: "Feb", revenue: 3200 },
  { month: "Mar", revenue: 3900 },
  { month: "Apr", revenue: 4800 },
  { month: "May", revenue: 5400 },
  { month: "Jun", revenue: 6200 },
  { month: "Jul", revenue: 6800 },
  { month: "Aug", revenue: 6500 },
  { month: "Sep", revenue: 5800 },
  { month: "Oct", revenue: 4500 },
  { month: "Nov", revenue: 3100 },
  { month: "Dec", revenue: 2968 },
];

const EXIT_SCENARIOS = [
  {
    scenario: "Sell After Renovation",
    value: "$350,000",
    profit: "$87,000",
    irr: "28%",
    multiple: "1.44×",
    color: COLORS.neutral,
  },
  {
    scenario: "Sell After Stabilization",
    value: "$420,000",
    profit: "$157,000",
    irr: "24%",
    multiple: "1.60×",
    color: COLORS.positive,
  },
  {
    scenario: "Long-Term STR Hold (5yr)",
    value: "$480,000",
    profit: "$190,560 total return",
    irr: "18%",
    multiple: "2.73×",
    color: COLORS.gold,
  },
];

const DEMAND_INDICATORS = [
  { label: "Tourism Demand", value: "Strong", color: COLORS.positive },
  {
    label: "Seasonality Sensitivity",
    value: "Moderate",
    color: COLORS.warning,
  },
  { label: "Occupancy Stability", value: "High", color: COLORS.positive },
  { label: "Revenue Volatility", value: "Low–Medium", color: COLORS.positive },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export function MadeiraPage() {
  const statusBadges = (
    <>
      <Badge
        className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1"
        style={{
          background: COLORS.warningSubtle,
          color: COLORS.warning,
          border: "1px solid oklch(0.68 0.17 70 / 0.3)",
        }}
      >
        Under Renovation
      </Badge>
      <Badge
        className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1"
        style={{
          background: COLORS.goldSubtle,
          color: COLORS.gold,
          border: `1px solid ${COLORS.goldBorder}`,
        }}
      >
        Lifestyle + STR Cashflow Asset
      </Badge>
    </>
  );

  return (
    <PageWrapper data-ocid="madeira.page">
      <PageHeader
        title="🇵🇹 Madeira — STR Portfolio"
        subtitle="Value-Add Conversion · Calheta, Madeira · Status: Under Renovation"
        backLink={{ to: "/portfolio", label: "Portfolio" }}
        actions={statusBadges}
      />

      {/* ── Section 1: Property Overview KPIs ── */}
      <section data-ocid="madeira.overview_section">
        <SectionHeader title="Property Overview" />
        <KpiGrid cols={4}>
          <KpiCard
            label="Purchase Price"
            value="$185,000"
            subtitle="Acquisition cost"
          />
          <KpiCard
            label="Renovation Budget"
            value="$78,000"
            subtitle="Total planned"
          />
          <KpiCard
            label="Total Capital Deployed"
            value="$195,000"
            subtitle="All-in to date"
            trend="down"
            trendLabel="Capital at risk"
          />
          <KpiCard
            label="Current Valuation"
            value="$320,000"
            subtitle="Current market est."
            trend="up"
            trendLabel="+72% from purchase"
            valueColor="gold"
          />
          <KpiCard
            label="Projected Stabilized Value"
            value="$420,000"
            subtitle="After full STR stabilization"
            trend="up"
            trendLabel="Post-stabilization"
            valueColor="gold"
          />
          <KpiCard
            label="Equity Created"
            value="$125,000"
            subtitle="Unrealized gain"
            trend="up"
            trendLabel="Unrealized gain"
            valueColor="gold"
          />
          <KpiCard
            label="Renovation Progress"
            value="68%"
            subtitle="Overall completion"
            trend="neutral"
            trendLabel="In progress"
          />
          <KpiCard
            label="Completion Date"
            value="Q3 2025"
            subtitle="Estimated target"
          />
        </KpiGrid>
      </section>

      {/* ── Section 2: Renovation Progress ── */}
      <section data-ocid="madeira.renovation_section">
        <SectionHeader title="Renovation Progress" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Budget overview */}
          <div className="card-elevated rounded-lg p-5 space-y-4">
            <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Budget Overview
            </p>
            <RowItem label="Total Renovation Budget" value="$78,000" />
            <RowItem
              label="Budget Spent to Date"
              value="$53,000"
              color={COLORS.warning}
            />
            <RowItem label="Remaining Budget" value="$25,000" />
            <RowItem label="Completion Target" value="Q3 2025" />
            <div className="pt-2 space-y-1">
              <div className="progress-gold h-[6px] rounded">
                <div
                  className="progress-gold-fill h-full rounded"
                  style={{ width: "68%" }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-mono tabular-nums">
                <span className="text-muted-foreground">$53K spent</span>
                <span style={{ color: COLORS.gold }}>68% complete</span>
              </div>
            </div>
          </div>

          {/* Milestone tracker */}
          <div className="card-elevated rounded-lg p-5 space-y-4">
            <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Milestone Tracker
            </p>
            {MILESTONES.map((m) => (
              <ProgressRow
                key={m.label}
                label={m.label}
                pct={m.pct}
                status={m.status}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 3: Unit-Level Performance ── */}
      <section data-ocid="madeira.units_section">
        <SectionHeader title="Unit-Level Performance (Projected — Stabilized)" />
        <div className="card-elevated rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-ocid="madeira.units_table">
              <thead>
                <tr
                  className="border-b"
                  style={{ borderColor: COLORS.goldBorder }}
                >
                  {[
                    "Unit",
                    "Size",
                    "Beds",
                    "Occupancy",
                    "ADR",
                    "Monthly Revenue",
                    "Monthly Costs",
                    "Monthly NOI",
                  ].map((h) => (
                    <th
                      key={h}
                      className="py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.1em] text-muted-foreground whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {UNITS.map((u, i) => (
                  <tr
                    key={u.id}
                    className="border-b border-border/10 hover:bg-muted/20 last:border-0"
                    data-ocid={`madeira.unit.${i + 1}`}
                  >
                    <td className="py-3 px-4 font-display font-semibold text-sm text-foreground whitespace-nowrap">
                      {u.id}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {u.size}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {u.beds}
                    </td>
                    <td className="py-3 px-4 text-sm font-mono tabular-nums text-foreground">
                      {u.occupancy}
                    </td>
                    <td className="py-3 px-4 text-sm font-mono tabular-nums text-foreground">
                      {u.adr}
                    </td>
                    <td
                      className="py-3 px-4 text-sm font-mono tabular-nums"
                      style={{ color: u.isOwner ? undefined : COLORS.positive }}
                    >
                      {u.revenue}
                    </td>
                    <td
                      className="py-3 px-4 text-sm font-mono tabular-nums"
                      style={{ color: u.isOwner ? undefined : COLORS.negative }}
                    >
                      {u.costs}
                    </td>
                    <td
                      className="py-3 px-4 text-sm font-mono tabular-nums font-bold"
                      style={{ color: u.isOwner ? undefined : COLORS.positive }}
                    >
                      {u.noi}
                    </td>
                  </tr>
                ))}
                {/* Total row */}
                <tr
                  className="border-t"
                  style={{
                    borderColor: COLORS.goldBorder,
                    background: COLORS.goldSubtle,
                  }}
                >
                  <td
                    colSpan={5}
                    className="py-3 px-4 text-[11px] font-display font-bold uppercase tracking-[0.1em]"
                    style={{ color: COLORS.gold }}
                  >
                    Total (3 Rental Units)
                  </td>
                  <td
                    className="py-3 px-4 text-sm font-mono tabular-nums font-bold"
                    style={{ color: COLORS.positive }}
                  >
                    $7,199/mo
                  </td>
                  <td
                    className="py-3 px-4 text-sm font-mono tabular-nums font-bold"
                    style={{ color: COLORS.negative }}
                  >
                    $2,040/mo
                  </td>
                  <td
                    className="py-3 px-4 text-sm font-mono tabular-nums font-bold"
                    style={{ color: COLORS.gold }}
                  >
                    $4,914/mo
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Section 4: STR Analytics Projections ── */}
      <section data-ocid="madeira.analytics_section">
        <SectionHeader title="STR Analytics Projections (Annual — Stabilized)" />
        <KpiGrid cols={5}>
          <KpiCard
            label="Annual Gross Income"
            value="$58,968"
            subtitle="3 units · 75% occ."
            trend="up"
            trendLabel="Projected"
            valueColor="gold"
          />
          <KpiCard
            label="Annual Operating Costs"
            value="$20,856"
            subtitle="All units combined"
            trend="down"
            trendLabel="Total opex"
          />
          <KpiCard
            label="Annual NOI"
            value="$38,112"
            subtitle="Net operating income"
            trend="up"
            trendLabel="After opex"
            valueColor="gold"
          />
          <KpiCard
            label="Net Yield"
            value="19.5%"
            subtitle="On capital deployed"
            trend="up"
            trendLabel="Annualised"
            valueColor="gold"
          />
          <KpiCard
            label="Cash-on-Cash Return"
            value="23.4%"
            subtitle="Annualised"
            trend="up"
            trendLabel="On invested capital"
            valueColor="gold"
          />
          <KpiCard label="ADR Range" value="$95–$130" subtitle="By unit type" />
          <KpiCard
            label="Occupancy Target"
            value="75%"
            subtitle="Annual average"
          />
          <KpiCard
            label="Peak Season Premium"
            value="+40%"
            subtitle="Jun–Sep uplift"
            trend="up"
            trendLabel="Peak boost"
          />
          <KpiCard
            label="Off-Season Discount"
            value="-25%"
            subtitle="Nov–Feb adjustment"
            trend="down"
            trendLabel="Seasonal adj."
          />
          <KpiCard
            label="Projected Monthly NOI"
            value="$4,914"
            subtitle="Combined all rental units"
            trend="up"
            trendLabel="Stabilized"
            valueColor="gold"
          />
        </KpiGrid>
      </section>
      {/* ── Section 5 & 6: Expenses + Refinancing side by side ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 5: Expense Tracker */}
        <section data-ocid="madeira.expenses_section">
          <SectionHeader title="Monthly Expense Tracker" />
          <div className="card-elevated rounded-lg p-5 space-y-2.5">
            {EXPENSES.map(({ label, value }) => (
              <RowItem key={label} label={label} value={value} />
            ))}
            <div
              className="pt-3 border-t"
              style={{ borderColor: COLORS.goldBorder }}
            >
              <div className="flex justify-between items-center">
                <span className="text-[12px] font-display font-bold uppercase tracking-[0.1em] text-foreground">
                  Total Monthly Costs
                </span>
                <span
                  className="text-base font-display font-black tabular-nums"
                  style={{ color: COLORS.negative }}
                >
                  $2,595
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Refinancing Readiness */}
        <section data-ocid="madeira.refinance_section">
          <SectionHeader title="Refinancing Readiness" />
          <div className="card-elevated rounded-lg p-5 space-y-2.5">
            <RowItem label="Purchase Price" value="$185,000" />
            <RowItem label="Renovation Investment" value="$78,000" />
            <RowItem label="Total Capital Deployed" value="$263,000" bold />
            <RowItem
              label="Projected Stabilized Value"
              value="$420,000"
              color={COLORS.positive}
              bold
            />
            <RowItem label="Expected Refinance LTV" value="65%" />
            <RowItem
              label="Estimated Refinance Amount"
              value="$273,000"
              color={COLORS.neutral}
            />
            <RowItem
              label="Current Equity"
              value="$125,000"
              color={COLORS.positive}
            />
            <div
              className="pt-3 border-t"
              style={{ borderColor: COLORS.goldBorder }}
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-[12px] font-display font-bold uppercase tracking-[0.1em] text-foreground">
                  Projected Capital Release
                </span>
                <span
                  className="text-base font-display font-black tabular-nums"
                  style={{ color: COLORS.gold }}
                >
                  $10,000
                </span>
              </div>
              {/* Refinance readiness score */}
              <div className="space-y-1">
                <p className="text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Refinance Readiness
                </p>
                <div className="progress-gold h-[5px]">
                  <div
                    className="progress-gold-fill h-full"
                    style={{ width: "55%" }}
                  />
                </div>
                <p className="text-[10px] font-mono tabular-nums text-muted-foreground">
                  55% — Under Renovation · Ready at stabilization (est. Q3 2025)
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ── Section 7: Seasonality Chart ── */}
      <section data-ocid="madeira.seasonality_section">
        <SectionHeader title="Monthly Revenue Seasonality (Projected)" />
        <div className="card-elevated rounded-lg p-5">
          <div className="flex flex-wrap gap-4 mb-4 text-[11px] font-display text-muted-foreground">
            <span>
              Total Projected Annual Revenue:{" "}
              <strong style={{ color: COLORS.positive }}>$58,968</strong>
            </span>
            <span>Peak: Jun–Sep</span>
            <span>Off-season: Nov–Feb</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={SEASONALITY_DATA}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.3 0 0 / 0.2)"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{
                  fill: COLORS.tick,
                  fontSize: 11,
                  fontFamily: "var(--font-display)",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v: number) => `$${(v / 1000).toFixed(1)}k`}
                tick={{
                  fill: COLORS.tick,
                  fontSize: 11,
                  fontFamily: "var(--font-display)",
                }}
                axisLine={false}
                tickLine={false}
                width={48}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                cursor={{ fill: "oklch(0.675 0.115 62 / 0.06)" }}
                formatter={(value: number) => [
                  `$${value.toLocaleString()}`,
                  "Revenue",
                ]}
              />
              <Bar dataKey="revenue" radius={[3, 3, 0, 0]}>
                {SEASONALITY_DATA.map((entry) => {
                  const isPeak = ["Jun", "Jul", "Aug", "Sep"].includes(
                    entry.month,
                  );
                  const isOffSeason = ["Nov", "Dec", "Jan", "Feb"].includes(
                    entry.month,
                  );
                  return (
                    <Cell
                      key={entry.month}
                      fill={
                        isPeak
                          ? CHART_HEX.gold
                          : isOffSeason
                            ? CHART_HEX.blue
                            : CHART_HEX.green
                      }
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-4 mt-3 text-[11px] font-display text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-sm inline-block"
                style={{ background: CHART_HEX.gold }}
              />
              Peak Season (+40%)
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-sm inline-block"
                style={{ background: CHART_HEX.green }}
              />
              Shoulder Season
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-sm inline-block"
                style={{ background: CHART_HEX.blue }}
              />
              Off-Season (-25%)
            </span>
          </div>
        </div>
      </section>

      {/* ── Section 8: Exit Scenarios ── */}
      <section data-ocid="madeira.exit_section">
        <SectionHeader title="Exit Scenario Simulator" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXIT_SCENARIOS.map((s, i) => (
            <div
              key={s.scenario}
              className="card-elevated rounded-lg p-5 space-y-4"
              data-ocid={`madeira.exit_scenario.${i + 1}`}
            >
              <div>
                <span
                  className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded"
                  style={{ background: `${s.color}22`, color: s.color }}
                >
                  Scenario {i + 1}
                </span>
                <p className="font-display font-bold text-[13px] uppercase tracking-[0.06em] text-foreground leading-tight mt-2">
                  {s.scenario}
                </p>
              </div>
              <div className="space-y-2.5">
                <RowItem label="Estimated Value" value={s.value} />
                <RowItem
                  label="Estimated Profit"
                  value={s.profit}
                  color={COLORS.positive}
                />
                <RowItem
                  label="Estimated IRR"
                  value={s.irr}
                  color={COLORS.positive}
                  bold
                />
                <RowItem
                  label="Equity Multiple"
                  value={s.multiple}
                  color={s.color}
                  bold
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 9: Tourism & Demand Indicators ── */}
      <section data-ocid="madeira.demand_section">
        <SectionHeader title="Tourism & Demand Indicators" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMAND_INDICATORS.map((d) => (
            <div
              key={d.label}
              className="card-elevated rounded-lg p-4 text-center space-y-1.5"
              data-ocid="madeira.demand_indicator"
            >
              <p className="text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {d.label}
              </p>
              <p
                className="text-lg font-display font-black"
                style={{ color: d.color }}
              >
                {d.value}
              </p>
            </div>
          ))}
        </div>

        {/* Active Strategy */}
        <div
          className="mt-4 rounded-lg p-4 flex items-center gap-3"
          style={{
            background: COLORS.neutralSubtle,
            border: "1px solid oklch(0.55 0.15 250 / 0.25)",
          }}
          data-ocid="madeira.strategy_badge"
        >
          <Zap className="w-4 h-4 shrink-0" style={{ color: COLORS.neutral }} />
          <div>
            <p className="text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Active Rental Strategy
            </p>
            <p
              className="text-[14px] font-display font-bold"
              style={{ color: COLORS.neutral }}
            >
              Hybrid STR + MTR
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 10: Financial Summary ── */}
      <section data-ocid="madeira.summary_section">
        <SectionHeader title="Madeira Asset Performance Summary" />
        <KpiGrid cols={4} className="mb-6">
          <KpiCard
            label="YTD Capital Deployed"
            value="$195,000"
            subtitle="As of current phase"
            trend="down"
            trendLabel="Capital deployed"
          />
          <KpiCard
            label="Proj. Annual NOI (Stabilized)"
            value="$38,112"
            subtitle="All 3 rental units"
            trend="up"
            trendLabel="Stabilized NOI"
            valueColor="gold"
          />
          <KpiCard
            label="EUR Currency Exposure"
            value="$320,000"
            subtitle="Current valuation"
            trend="neutral"
            trendLabel="EUR asset"
          />
          <KpiCard
            label="Proj. Monthly NOI"
            value="$4,914"
            subtitle="Combined rental units"
            trend="up"
            trendLabel="Stabilized"
            valueColor="gold"
          />
        </KpiGrid>

        {/* Portfolio role callout */}
        <div
          className="rounded-lg p-5 flex flex-col sm:flex-row sm:items-center gap-4"
          style={{
            background: COLORS.goldSubtle,
            border: `1px solid ${COLORS.goldBorder}`,
          }}
          data-ocid="madeira.role_callout"
        >
          <div className="flex-1">
            <p className="text-[10px] font-display font-bold uppercase tracking-[0.18em] text-muted-foreground mb-1">
              Portfolio Classification
            </p>
            <p
              className="font-display font-black text-xl uppercase tracking-[0.1em]"
              style={{ color: COLORS.gold }}
            >
              Lifestyle + STR Cashflow Asset
            </p>
            <p className="text-sm text-muted-foreground mt-1.5 font-body">
              European value-add STR conversion with refinancing upside.
              EUR-denominated, Calheta, Madeira. Multi-unit conversion with
              Owner Unit + 3 short-term rental apartments.
            </p>
          </div>
          <div className="shrink-0 text-right space-y-1">
            <p
              className="text-3xl font-display font-black tabular-nums"
              style={{ color: COLORS.positive }}
            >
              $420K
            </p>
            <p className="text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Proj. Stabilized Value
            </p>
            <p
              className="text-sm font-display font-bold"
              style={{ color: COLORS.positive }}
            >
              19.5% Net Yield
            </p>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
