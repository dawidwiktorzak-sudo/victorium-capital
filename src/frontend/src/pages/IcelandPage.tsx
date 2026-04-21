import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  Building2,
  DollarSign,
  FileText,
  Home,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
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
import { CHART_HEX, COLORS, TOOLTIP_STYLE } from "../lib/colorConstants";

// ── StatusBadge inline (lightweight, no import chain needed) ─────────────────

function SBadge({
  status,
}: {
  status: "Occupied" | "Vacant" | "Current" | "Overdue" | "—" | string;
}) {
  let bg: string = COLORS.positiveSubtle;
  let color: string = COLORS.positive;
  let border = "oklch(0.62 0.18 145 / 0.3)";

  if (status === "Vacant" || status === "Overdue") {
    bg = COLORS.negativeSubtle;
    color = COLORS.negative;
    border = "oklch(0.58 0.22 22 / 0.3)";
  } else if (status === "In Progress") {
    bg = COLORS.warningSubtle;
    color = COLORS.warning;
    border = "oklch(0.68 0.17 70 / 0.3)";
  } else if (status === "Scheduled" || status === "—") {
    bg = COLORS.neutralSubtle;
    color = COLORS.neutral;
    border = "oklch(0.55 0.15 250 / 0.3)";
  }

  return (
    <span
      className="text-[11px] font-display font-semibold px-2 py-0.5 rounded"
      style={{ background: bg, color, border: `1px solid ${border}` }}
    >
      {status}
    </span>
  );
}

// ── Data ─────────────────────────────────────────────────────────────────────

const UNITS = [
  {
    id: "unit-1",
    unit: "Apt 101",
    size: "68 m²",
    tenant: "Björn Sigurdsson",
    rent: "$1,200",
    leaseStart: "Jan 2023",
    leaseEnd: "Dec 2024",
    payment: "Current" as const,
    occupancy: "Occupied" as const,
  },
  {
    id: "unit-2",
    unit: "Apt 102",
    size: "72 m²",
    tenant: "Helga Magnúsdóttir",
    rent: "$1,350",
    leaseStart: "Mar 2023",
    leaseEnd: "Mar 2025",
    payment: "Current" as const,
    occupancy: "Occupied" as const,
  },
  {
    id: "unit-3",
    unit: "Apt 201",
    size: "65 m²",
    tenant: "Gunnar Þórsson",
    rent: "$1,100",
    leaseStart: "Jun 2023",
    leaseEnd: "Jun 2025",
    payment: "Current" as const,
    occupancy: "Occupied" as const,
  },
  {
    id: "unit-4",
    unit: "Apt 202",
    size: "58 m²",
    tenant: "—",
    rent: "$0",
    leaseStart: "—",
    leaseEnd: "—",
    payment: "—" as const,
    occupancy: "Vacant" as const,
  },
];

const OPERATING_COSTS = [
  { label: "Electricity", monthly: 220 },
  { label: "Heating", monthly: 380 },
  { label: "Water", monthly: 85 },
  { label: "Insurance", monthly: 145 },
  { label: "Property Tax", monthly: 210 },
  { label: "Maintenance", monthly: 180 },
  { label: "Repairs", monthly: 120 },
  { label: "Cleaning", monthly: 95 },
  { label: "Snow Removal", monthly: 75 },
  { label: "Shared Building Costs", monthly: 140 },
];

const TOTAL_OPEX = OPERATING_COSTS.reduce((s, c) => s + c.monthly, 0); // 1650

const MAINTENANCE_LOG = [
  {
    date: "Mar 2025",
    unit: "Apt 302",
    issue: "Heating system service",
    cost: "$320",
    status: "Completed",
  },
  {
    date: "Feb 2025",
    unit: "Common",
    issue: "Snow removal & exterior upkeep",
    cost: "$130",
    status: "Completed",
  },
  {
    date: "Jan 2025",
    unit: "Apt 101",
    issue: "Window seal replacement",
    cost: "$160",
    status: "Completed",
  },
  {
    date: "Apr 2025",
    unit: "Apt 202",
    issue: "Full unit refresh (vacancy preparation)",
    cost: "$610",
    status: "In Progress",
  },
  {
    date: "May 2025",
    unit: "Common",
    issue: "Annual elevator safety inspection",
    cost: "$230",
    status: "Scheduled",
  },
  {
    date: "Jun 2025",
    unit: "All Units",
    issue: "Preventive plumbing check",
    cost: "$280",
    status: "Scheduled",
  },
];

// 12-month rent vs NOI trend
const RENT_NOI_TREND = [
  { month: "May", rent: 4800, noi: 3150 },
  { month: "Jun", rent: 4800, noi: 3100 },
  { month: "Jul", rent: 4800, noi: 3200 },
  { month: "Aug", rent: 4800, noi: 3150 },
  { month: "Sep", rent: 4800, noi: 3050 },
  { month: "Oct", rent: 4800, noi: 3200 },
  { month: "Nov", rent: 4800, noi: 3100 },
  { month: "Dec", rent: 4800, noi: 3150 },
  { month: "Jan", rent: 4800, noi: 2950 },
  { month: "Feb", rent: 4800, noi: 3050 },
  { month: "Mar", rent: 4800, noi: 3200 },
  { month: "Apr", rent: 4800, noi: 3150 },
];

// Expense breakdown for pie chart
const EXPENSE_PIE = OPERATING_COSTS.map((c) => ({
  name: c.label,
  value: c.monthly,
}));

const PIE_COLORS = [
  CHART_HEX.gold,
  CHART_HEX.blue,
  CHART_HEX.green,
  CHART_HEX.grey,
  CHART_HEX.red,
  "#8B6F2E",
  "#2E5F8B",
  "#2E8B5F",
  "#8B2E2E",
  "#5F5F5F",
];

// ── Subcomponents ─────────────────────────────────────────────────────────────

function InfoRow({
  label,
  value,
  valueColor,
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/10 last:border-0">
      <span className="text-[12px] font-display text-muted-foreground">
        {label}
      </span>
      <span
        className="text-[13px] font-display font-semibold text-right"
        style={{ color: valueColor ?? "oklch(var(--foreground))" }}
      >
        {value}
      </span>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function IcelandPage() {
  const statusBadges = (
    <>
      <Badge
        className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1 border"
        style={{
          background: COLORS.positiveSubtle,
          color: COLORS.positive,
          border: "1px solid oklch(0.62 0.18 145 / 0.3)",
        }}
      >
        Stabilized
      </Badge>
      <Badge
        className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1 border"
        style={{
          background: COLORS.goldSubtle,
          color: COLORS.gold,
          border: `1px solid ${COLORS.goldBorder}`,
        }}
      >
        Stability Asset
      </Badge>
      <Badge
        className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1 border"
        style={{
          background: COLORS.neutralSubtle,
          color: COLORS.neutral,
          border: "1px solid oklch(0.55 0.15 250 / 0.3)",
        }}
      >
        ISK / EUR
      </Badge>
    </>
  );

  return (
    <PageWrapper data-ocid="iceland.page">
      <PageHeader
        title="🇮🇸 Iceland — Rental Portfolio"
        subtitle="Reykjavík Residential · 4-unit stabilized rental building · Laugavegur District"
        backLink={{ to: "/portfolio", label: "Portfolio" }}
        actions={statusBadges}
      />

      {/* Section 1 — KPI Overview */}
      <section data-ocid="iceland.kpi_section">
        <SectionHeader title="Asset Overview" />
        <KpiGrid cols={5}>
          <KpiCard
            label="Monthly Gross Rent"
            value="$4,800"
            subtitle="3 occupied units"
            icon={<DollarSign className="w-4 h-4" />}
            valueColor="gold"
            data-ocid="iceland.kpi.gross_rent"
          />
          <KpiCard
            label="Monthly OpEx"
            value="$1,650"
            subtitle="All cost categories"
            icon={<TrendingUp className="w-4 h-4" />}
            valueColor="white"
            data-ocid="iceland.kpi.opex"
          />
          <KpiCard
            label="Monthly NOI"
            value="$3,150"
            subtitle="Net Operating Income"
            icon={<TrendingUp className="w-4 h-4" />}
            trend="up"
            trendLabel="+2.1% vs prior mo."
            valueColor="gold"
            data-ocid="iceland.kpi.noi"
          />
          <KpiCard
            label="Annual NOI"
            value="$37,800"
            subtitle="Projected full year"
            icon={<BarChart3Icon />}
            valueColor="gold"
            data-ocid="iceland.kpi.annual_noi"
          />
          <KpiCard
            label="Gross Yield"
            value="5.8%"
            subtitle="Annualised"
            icon={<PercentIcon />}
            valueColor="gold"
            data-ocid="iceland.kpi.gross_yield"
          />
          <KpiCard
            label="Net Yield"
            value="3.8%"
            subtitle="After OpEx"
            icon={<PercentIcon />}
            valueColor="gold"
            data-ocid="iceland.kpi.net_yield"
          />
          <KpiCard
            label="Occupancy Rate"
            value="92%"
            subtitle="3 of 4 units"
            trend="up"
            trendLabel="Target: 95%"
            valueColor="gold"
            data-ocid="iceland.kpi.occupancy"
          />
          <KpiCard
            label="LTV"
            value="43%"
            subtitle="Loan-to-Value"
            valueColor="white"
            data-ocid="iceland.kpi.ltv"
          />
          <KpiCard
            label="DSCR"
            value="1.8×"
            subtitle="Debt Service Coverage"
            trend="up"
            trendLabel="Healthy coverage"
            valueColor="gold"
            data-ocid="iceland.kpi.dscr"
          />
          <KpiCard
            label="Equity Value"
            value="$680K"
            subtitle="Current est. equity"
            icon={<Building2 className="w-4 h-4" />}
            valueColor="gold"
            data-ocid="iceland.kpi.equity"
          />
        </KpiGrid>
      </section>

      {/* Section 2 — Unit-Level Tracking */}
      <section data-ocid="iceland.units_section">
        <SectionHeader title="Unit-Level Tracking" />
        <div className="card-elevated rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-ocid="iceland.units_table">
              <thead>
                <tr
                  className="border-b"
                  style={{ borderColor: COLORS.goldBorder }}
                >
                  {[
                    "Unit",
                    "Size",
                    "Tenant",
                    "Monthly Rent",
                    "Lease Start",
                    "Lease End",
                    "Payment",
                    "Occupancy",
                  ].map((h) => (
                    <th
                      key={h}
                      className="py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground"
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
                    className="border-b border-border/10 hover:bg-muted/20 transition-colors last:border-0"
                    data-ocid={`iceland.unit.${i + 1}`}
                  >
                    <td className="py-3 px-4 font-display font-semibold text-sm text-foreground">
                      {u.unit}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {u.size}
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">
                      {u.tenant}
                    </td>
                    <td className="py-3 px-4 text-sm font-mono tabular-nums text-foreground">
                      {u.rent}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {u.leaseStart}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {u.leaseEnd}
                    </td>
                    <td className="py-3 px-4">
                      <SBadge status={u.payment} />
                    </td>
                    <td className="py-3 px-4">
                      <SBadge status={u.occupancy} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3 — Operating Costs Breakdown */}
      <section data-ocid="iceland.costs_section">
        <SectionHeader title="Operating Costs Breakdown" />
        <div className="card-elevated rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border/10">
            <div className="p-5">
              <p
                className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4"
                style={{ color: COLORS.goldDim }}
              >
                Monthly Cost Categories
              </p>
              <div className="space-y-0">
                {OPERATING_COSTS.map(({ label, monthly }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between py-2 border-b border-border/10 last:border-0"
                  >
                    <span className="text-[12px] font-display text-muted-foreground">
                      {label}
                    </span>
                    <span className="text-[13px] font-mono tabular-nums font-semibold text-foreground">
                      ${monthly.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 flex flex-col justify-between">
              <div>
                <p
                  className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4"
                  style={{ color: COLORS.goldDim }}
                >
                  Cost Summary
                </p>
                <div className="space-y-3">
                  <InfoRow
                    label="Total Monthly OpEx"
                    value={`$${TOTAL_OPEX.toLocaleString()}`}
                  />
                  <InfoRow
                    label="Annual Operating Costs"
                    value={`$${(TOTAL_OPEX * 12).toLocaleString()}`}
                  />
                  <InfoRow
                    label="OpEx as % of Gross Rent"
                    value={`${Math.round((TOTAL_OPEX / 4800) * 100)}%`}
                  />
                  <InfoRow
                    label="NOI (after OpEx)"
                    value="$3,150 / mo"
                    valueColor={COLORS.positive}
                  />
                  <InfoRow label="CapEx Reserve (included)" value="Allocated" />
                </div>
              </div>
              <div
                className="mt-6 rounded-lg p-4"
                style={{
                  background: COLORS.positiveSubtle,
                  border: "1px solid oklch(0.62 0.18 145 / 0.25)",
                }}
              >
                <p
                  className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-1"
                  style={{ color: COLORS.positive }}
                >
                  Net Margin
                </p>
                <p
                  className="text-2xl font-display font-black tabular-nums"
                  style={{ color: COLORS.positive }}
                >
                  65.6%
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">
                  NOI / Gross Rent ratio
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 & 5 — Loan + Equity side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Loan & Leverage */}
        <section data-ocid="iceland.loan_section">
          <SectionHeader title="Loan & Leverage" />
          <div className="card-elevated rounded-lg p-5">
            <InfoRow label="Original Loan" value="$720,000" />
            <InfoRow label="Current Balance" value="$514,000" />
            <InfoRow label="Interest Rate" value="3.2% (fixed)" />
            <InfoRow label="Monthly Payment" value="$2,400" />

            {/* Principal vs Interest split */}
            <div className="py-3 border-b border-border/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-display text-muted-foreground">
                  Principal / Interest Split
                </span>
                <span className="text-[12px] font-display font-semibold text-foreground">
                  $1,600 / $800
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden bg-muted/40">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: "66.7%",
                    background: `linear-gradient(to right, ${COLORS.positive}, ${COLORS.positiveBright})`,
                  }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span
                  className="text-[10px] font-display"
                  style={{ color: COLORS.positive }}
                >
                  Principal 66.7%
                </span>
                <span
                  className="text-[10px] font-display"
                  style={{ color: COLORS.warning }}
                >
                  Interest 33.3%
                </span>
              </div>
            </div>

            <InfoRow label="LTV" value="43%" valueColor={COLORS.positive} />
            <InfoRow label="DSCR" value="1.8×" valueColor={COLORS.positive} />
            <InfoRow label="Remaining Term" value="~22 years" />

            <div
              className="mt-4 rounded-lg p-4"
              style={{
                background: COLORS.goldSubtle,
                border: `1px solid ${COLORS.goldBorder}`,
              }}
            >
              <p
                className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-1"
                style={{ color: COLORS.gold }}
              >
                Debt Status
              </p>
              <p
                className="text-base font-display font-bold"
                style={{ color: COLORS.gold }}
              >
                Performing · Low LTV · Healthy Coverage
              </p>
            </div>
          </div>
        </section>

        {/* Equity Growth */}
        <section data-ocid="iceland.equity_section">
          <SectionHeader title="Equity Growth" />
          <div className="card-elevated rounded-lg p-5">
            <InfoRow label="Purchase Price" value="$845,000" />
            <InfoRow label="Current Valuation" value="$1,200,000" />
            <InfoRow
              label="Equity Created"
              value="+$355,000"
              valueColor={COLORS.positive}
            />
            <InfoRow
              label="Appreciation"
              value="+42% since acquisition"
              valueColor={COLORS.positive}
            />
            <InfoRow label="Value Per Unit (avg)" value="$300,000" />
            <InfoRow label="Acquisition Date" value="Q2 2021" />
            <InfoRow label="Hold Period" value="~4 years" />

            {/* Equity progress bar */}
            <div className="py-3 border-b border-border/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-display text-muted-foreground">
                  Equity vs Debt
                </span>
                <span
                  className="text-[12px] font-display font-semibold"
                  style={{ color: COLORS.positive }}
                >
                  57% equity
                </span>
              </div>
              <div className="h-2 rounded-full overflow-hidden bg-muted/40">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: "57%",
                    background: `linear-gradient(to right, ${COLORS.gold}, ${COLORS.positive})`,
                  }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span
                  className="text-[10px] font-display"
                  style={{ color: COLORS.gold }}
                >
                  Equity $686K
                </span>
                <span
                  className="text-[10px] font-display"
                  style={{ color: COLORS.neutral }}
                >
                  Debt $514K
                </span>
              </div>
            </div>

            <div
              className="mt-4 rounded-lg p-4"
              style={{
                background: COLORS.positiveSubtle,
                border: "1px solid oklch(0.62 0.18 145 / 0.25)",
              }}
            >
              <p
                className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-1"
                style={{ color: COLORS.positive }}
              >
                Equity IRR (est.)
              </p>
              <p
                className="text-2xl font-display font-black tabular-nums"
                style={{ color: COLORS.positive }}
              >
                11.4%
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                Blended appreciation + cash-on-cash
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Section 6 — Charts */}
      <section data-ocid="iceland.charts_section">
        <SectionHeader title="Performance Analytics" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rent vs NOI trend */}
          <div className="card-elevated rounded-lg p-5">
            <p
              className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4"
              style={{ color: COLORS.goldDim }}
            >
              Monthly Rent vs NOI — 12 Months
            </p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart
                data={RENT_NOI_TREND}
                margin={{ top: 4, right: 4, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="gradRent" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={CHART_HEX.gold}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={CHART_HEX.gold}
                      stopOpacity={0}
                    />
                  </linearGradient>
                  <linearGradient id="gradNOI" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor={CHART_HEX.green}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={CHART_HEX.green}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={COLORS.borderDivider}
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: COLORS.tick, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: COLORS.tick, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(1)}k`}
                />
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  formatter={(v: number, name: string) => [
                    `$${v.toLocaleString()}`,
                    name === "rent" ? "Gross Rent" : "NOI",
                  ]}
                />
                <Legend
                  formatter={(value: string) =>
                    value === "rent" ? "Gross Rent" : "NOI"
                  }
                  wrapperStyle={{
                    fontSize: 11,
                    fontFamily: "var(--font-display)",
                    color: COLORS.tick,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="rent"
                  stroke={CHART_HEX.gold}
                  strokeWidth={2}
                  fill="url(#gradRent)"
                  dot={false}
                />
                <Area
                  type="monotone"
                  dataKey="noi"
                  stroke={CHART_HEX.green}
                  strokeWidth={2}
                  fill="url(#gradNOI)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Expense Breakdown Pie */}
          <div className="card-elevated rounded-lg p-5">
            <p
              className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4"
              style={{ color: COLORS.goldDim }}
            >
              Operating Expense Breakdown
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie
                    data={EXPENSE_PIE}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {EXPENSE_PIE.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={PIE_COLORS[idx % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(v: number) => [`$${v}`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1 min-w-0 flex-1">
                {OPERATING_COSTS.map((c, idx) => (
                  <div key={c.label} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{
                        background: PIE_COLORS[idx % PIE_COLORS.length],
                      }}
                    />
                    <span className="text-[11px] font-display text-muted-foreground truncate flex-1">
                      {c.label}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-foreground shrink-0">
                      ${c.monthly}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Maintenance Log */}
      <section data-ocid="iceland.maintenance_section">
        <SectionHeader title="Maintenance Log" />
        <div className="card-elevated rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table
              className="w-full text-sm"
              data-ocid="iceland.maintenance_table"
            >
              <thead>
                <tr
                  className="border-b"
                  style={{ borderColor: COLORS.goldBorder }}
                >
                  {[
                    "Date",
                    "Unit / Area",
                    "Issue Description",
                    "Cost",
                    "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MAINTENANCE_LOG.map((row, i) => (
                  <tr
                    key={`${row.date}-${row.unit}`}
                    className="border-b border-border/10 hover:bg-muted/20 transition-colors last:border-0"
                    data-ocid={`iceland.maintenance.${i + 1}`}
                  >
                    <td className="py-2.5 px-4 text-sm text-muted-foreground whitespace-nowrap">
                      {row.date}
                    </td>
                    <td className="py-2.5 px-4 text-sm font-display font-semibold text-foreground">
                      {row.unit}
                    </td>
                    <td className="py-2.5 px-4 text-sm text-foreground">
                      {row.issue}
                    </td>
                    <td className="py-2.5 px-4 text-sm font-mono tabular-nums text-muted-foreground whitespace-nowrap">
                      {row.cost}
                    </td>
                    <td className="py-2.5 px-4">
                      <SBadge status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 8 — Lease Management */}
      <section data-ocid="iceland.lease_section">
        <SectionHeader title="Lease Management" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Active Leases",
              value: "3",
              icon: <FileText className="w-4 h-4" />,
              color: COLORS.positive,
            },
            {
              label: "Expiring (90 days)",
              value: "1",
              icon: <AlertCircle className="w-4 h-4" />,
              color: COLORS.warning,
            },
            {
              label: "Overdue Payments",
              value: "0",
              icon: <DollarSign className="w-4 h-4" />,
              color: COLORS.positive,
            },
            {
              label: "Avg. Lease Duration",
              value: "18 mo",
              icon: <Users className="w-4 h-4" />,
              color: COLORS.neutral,
            },
          ].map(({ label, value, icon, color }) => (
            <div
              key={label}
              className="card-elevated rounded-lg p-4 flex flex-col gap-2"
              data-ocid="iceland.lease_kpi"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  {label}
                </span>
                <span style={{ color }} aria-hidden="true">
                  {icon}
                </span>
              </div>
              <p
                className="text-2xl font-display font-black tabular-nums leading-none"
                style={{ color }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Active leases list */}
        <div className="card-elevated rounded-lg overflow-hidden">
          <div
            className="px-5 py-3 border-b"
            style={{ borderColor: COLORS.goldBorder }}
          >
            <p
              className="text-[10px] font-display font-bold uppercase tracking-[0.12em]"
              style={{ color: COLORS.goldDim }}
            >
              Active Lease Register
            </p>
          </div>
          <div className="divide-y divide-border/10">
            {UNITS.filter((u) => u.occupancy === "Occupied").map((u, i) => (
              <div
                key={u.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 hover:bg-muted/20 transition-colors"
                data-ocid={`iceland.lease.${i + 1}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-7 h-7 rounded flex items-center justify-center text-[11px] font-display font-bold shrink-0"
                    style={{
                      background: COLORS.goldSubtle,
                      color: COLORS.gold,
                    }}
                  >
                    {u.unit.slice(-3)}
                  </span>
                  <div>
                    <p className="text-sm font-display font-semibold text-foreground">
                      {u.tenant}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {u.unit} · {u.size}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  <div className="text-right">
                    <p className="text-[11px] text-muted-foreground">Rent</p>
                    <p className="text-sm font-mono font-semibold tabular-nums text-foreground">
                      {u.rent}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-muted-foreground">
                      Lease End
                    </p>
                    <p className="text-sm font-display font-semibold text-foreground">
                      {u.leaseEnd}
                    </p>
                  </div>
                  <SBadge status={u.payment} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Financial Summary YTD */}
      <section data-ocid="iceland.summary_section">
        <SectionHeader title="Financial Summary" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* YTD */}
          <div className="card-elevated rounded-lg p-5">
            <p
              className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4"
              style={{ color: COLORS.goldDim }}
            >
              Year-to-Date (YTD)
            </p>
            <InfoRow label="YTD Gross Income" value="$43,200" />
            <InfoRow label="YTD Operating Expenses" value="$14,850" />
            <InfoRow
              label="YTD NOI"
              value="$28,350"
              valueColor={COLORS.positive}
            />
            <InfoRow label="YTD Maintenance Costs" value="$1,500" />
            <InfoRow label="YTD Loan Payments" value="$21,600" />
          </div>

          {/* Annual Projection */}
          <div className="card-elevated rounded-lg p-5">
            <p
              className="text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4"
              style={{ color: COLORS.goldDim }}
            >
              Full Year Projection
            </p>
            <InfoRow label="Projected Gross Revenue" value="$57,600" />
            <InfoRow label="Projected Operating Expenses" value="$19,800" />
            <InfoRow
              label="Projected NOI"
              value="$37,800"
              valueColor={COLORS.positive}
            />
            <InfoRow
              label="Net Yield (projected)"
              value="3.8%"
              valueColor={COLORS.gold}
            />
            <InfoRow
              label="Cash-on-Cash Return"
              value="4.2%"
              valueColor={COLORS.gold}
            />
          </div>
        </div>
      </section>

      {/* Portfolio Role Callout */}
      <div
        className="rounded-lg p-5 flex flex-col sm:flex-row sm:items-center gap-6"
        style={{
          background: COLORS.goldSubtle,
          border: `1px solid ${COLORS.goldBorder}`,
        }}
        data-ocid="iceland.role_callout"
      >
        <div className="flex-1">
          <p
            className="text-[10px] font-display font-bold uppercase tracking-[0.18em] mb-1"
            style={{ color: COLORS.goldDim }}
          >
            Portfolio Classification
          </p>
          <p
            className="font-display font-black text-lg uppercase tracking-[0.1em]"
            style={{ color: COLORS.gold }}
          >
            Stability Asset
          </p>
          <p className="text-sm text-muted-foreground mt-1 font-body max-w-lg">
            Long-term capital preservation and equity-building property. ISK /
            EUR income stream with a stable tenant base, low leverage, and
            strong DSCR. Positioned as the anchor stability asset in Victorium
            Capital's international portfolio.
          </p>
        </div>
        <div className="flex gap-8 shrink-0">
          <div className="text-center">
            <p
              className="text-3xl font-display font-black tabular-nums"
              style={{ color: COLORS.positive }}
            >
              92%
            </p>
            <p className="text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Occupancy
            </p>
          </div>
          <div className="text-center">
            <p
              className="text-3xl font-display font-black tabular-nums"
              style={{ color: COLORS.gold }}
            >
              3.8%
            </p>
            <p className="text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Net Yield
            </p>
          </div>
          <div className="text-center">
            <p
              className="text-3xl font-display font-black tabular-nums"
              style={{ color: COLORS.positive }}
            >
              1.8×
            </p>
            <p className="text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              DSCR
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

// ── Tiny inline icon helpers (avoid extra imports) ────────────────────────────

function BarChart3Icon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      role="img"
    >
      <title>Bar chart</title>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function PercentIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      role="img"
    >
      <title>Percent</title>
      <line x1="19" y1="5" x2="5" y2="19" />
      <circle cx="6.5" cy="6.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  );
}
