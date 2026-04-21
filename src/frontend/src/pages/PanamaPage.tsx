import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Calendar,
  DollarSign,
  Shield,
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

// ── Shared micro-components ──────────────────────────────────────────────────

interface ProgressBarProps {
  pct: number;
  label?: string;
  color?: string;
}

function ProgressBar({ pct, label, color }: ProgressBarProps) {
  return (
    <div>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <p className="text-[11px] font-display text-muted-foreground">
            {label}
          </p>
          <p
            className="text-[11px] font-mono tabular-nums"
            style={{ color: color ?? COLORS.gold }}
          >
            {pct}%
          </p>
        </div>
      )}
      <div className="h-1.5 rounded-full bg-muted/40 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color ?? COLORS.gold }}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: "Paid" | "Upcoming" | "Pending" }) {
  const styles: Record<string, { bg: string; color: string }> = {
    Paid: { bg: "oklch(0.62 0.18 145 / 0.15)", color: COLORS.positive },
    Upcoming: { bg: "oklch(0.68 0.17 70 / 0.15)", color: COLORS.warning },
    Pending: { bg: "oklch(0.55 0.15 250 / 0.15)", color: COLORS.neutral },
  };
  const s = styles[status] ?? styles.Pending;
  return (
    <span
      className="text-[11px] font-display font-semibold px-2.5 py-0.5 rounded"
      style={{ background: s.bg, color: s.color }}
    >
      {status}
    </span>
  );
}

// ── Static data ───────────────────────────────────────────────────────────────

const UNITS = [
  {
    id: "A-1204",
    floor: "12",
    tower: "Tower A",
    size: "78 sqm",
    purchasePrice: "$145,000",
    capitalDeployed: "$95,000",
    remaining: "$50,000",
    progress: 62,
    delivery: "Q4 2025",
  },
  {
    id: "A-1205",
    floor: "12",
    tower: "Tower A",
    size: "85 sqm",
    purchasePrice: "$165,000",
    capitalDeployed: "$105,000",
    remaining: "$60,000",
    progress: 62,
    delivery: "Q4 2025",
  },
  {
    id: "B-0804",
    floor: "8",
    tower: "Tower B",
    size: "92 sqm",
    purchasePrice: "$175,000",
    capitalDeployed: "$85,000",
    remaining: "$90,000",
    progress: 58,
    delivery: "Q4 2025",
  },
];

const PAYMENT_SCHEDULE = [
  {
    milestone: "Initial Deposit",
    date: "Aug 2022",
    amount: "$28,500",
    status: "Paid" as const,
    pct: "5.9%",
  },
  {
    milestone: "20% Milestone",
    date: "Mar 2023",
    amount: "$58,000",
    status: "Paid" as const,
    pct: "12.0%",
  },
  {
    milestone: "30% Construction",
    date: "Dec 2023",
    amount: "$87,000",
    status: "Paid" as const,
    pct: "17.9%",
  },
  {
    milestone: "40% Completion",
    date: "Sep 2024",
    amount: "$111,500",
    status: "Paid" as const,
    pct: "23.0%",
  },
  {
    milestone: "Final Payment at Delivery",
    date: "Q4 2025",
    amount: "$200,000",
    status: "Pending" as const,
    pct: "41.2%",
  },
];

const MILESTONES = [
  { name: "Foundation", status: "Done", pct: 100 },
  { name: "Structural Frame", status: "Done", pct: 100 },
  { name: "External Facade", status: "In Progress", pct: 80 },
  { name: "Internal Partitions", status: "In Progress", pct: 40 },
  { name: "Finishing", status: "Not Started", pct: 0 },
];

const YIELD_METRICS = [
  {
    label: "Expected Monthly Rent (avg/unit)",
    value: "$2,800",
    color: COLORS.gold,
  },
  {
    label: "Expected Annual Gross Income (3 units)",
    value: "$100,800",
    color: COLORS.positive,
  },
  { label: "Management Fees (8%)", value: "$8,064", color: COLORS.warning },
  { label: "HOA Fees", value: "$7,200", color: COLORS.warning },
  { label: "Maintenance", value: "$3,600", color: COLORS.warning },
  { label: "Expected Annual NOI", value: "$81,936", color: COLORS.positive },
  { label: "Projected Gross Yield", value: "16.9%", color: COLORS.positive },
  { label: "Projected Net Yield", value: "16.9%", color: COLORS.positive },
  {
    label: "Cash-on-Cash Return (on deployed)",
    value: "28.7%",
    color: COLORS.gold,
  },
];

const APPRECIATION = [
  { label: "Total Purchase Price", value: "$485,000", color: undefined },
  {
    label: "Current Developer Valuation",
    value: "$520,000",
    color: COLORS.gold,
  },
  {
    label: "Projected Delivery Value",
    value: "$650,000",
    color: COLORS.positive,
  },
  {
    label: "Projected Stabilized Value",
    value: "$720,000",
    color: COLORS.positive,
  },
  {
    label: "Equity Created at Delivery",
    value: "$165,000",
    color: COLORS.positive,
  },
  {
    label: "Unrealized Gain (Post-Stabilization)",
    value: "$235,000",
    color: COLORS.gold,
  },
];

const EXIT_SCENARIOS = [
  {
    label: "Sell at Delivery",
    timeline: "Q4 2025",
    value: "$650,000",
    profit: "$165,000",
    irr: "22%",
    multiple: "1.58x",
  },
  {
    label: "Sell After Stabilization",
    timeline: "+2 years",
    value: "$720,000",
    profit: "$235,000",
    irr: "19%",
    multiple: "1.82x",
  },
  {
    label: "Long-Term Hold",
    timeline: "5 years",
    value: "$820,000",
    profit: "$469,680",
    irr: "16%",
    multiple: "2.65x",
  },
];

// Chart: capital deployed timeline
const CAPITAL_CHART = [
  { month: "Aug '22", deployed: 28500, label: "Initial Deposit" },
  { month: "Mar '23", deployed: 86500, label: "+20% Milestone" },
  { month: "Dec '23", deployed: 173500, label: "+30% Construction" },
  { month: "Sep '24", deployed: 285000, label: "+40% Completion" },
  { month: "Q4 '25", deployed: 485000, label: "Final Payment" },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export function PanamaPage() {
  const capitalDeployed = 285000;
  const totalPurchase = 485000;
  const deployedPct = Math.round((capitalDeployed / totalPurchase) * 100);

  const statusBadges = (
    <>
      <Badge
        className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1"
        style={{
          background: COLORS.goldSubtle,
          color: COLORS.gold,
          border: `1px solid ${COLORS.goldBorder}`,
        }}
      >
        Growth + USD Hedge Asset
      </Badge>
      <Badge
        className="text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1"
        style={{
          background: "oklch(0.55 0.15 250 / 0.15)",
          color: COLORS.neutral,
          border: "1px solid oklch(0.55 0.15 250 / 0.3)",
        }}
      >
        Under Construction
      </Badge>
    </>
  );

  return (
    <PageWrapper data-ocid="panama.page">
      <PageHeader
        title="🇵🇦 Panama — Playa Bonita"
        subtitle="Preconstruction Investment · Status: Under Construction"
        backLink={{ to: "/portfolio", label: "Portfolio" }}
        actions={statusBadges}
      />

      {/* ── Section 1: Investment Overview KPIs ─────────────────────────────── */}
      <section data-ocid="panama.kpi_section">
        <SectionHeader title="Investment Overview" />
        <KpiGrid cols={4}>
          <KpiCard
            label="Total Capital Deployed"
            value="$285,000"
            subtitle="58.8% of purchase"
            valueColor="gold"
            data-ocid="panama.kpi.deployed"
          />
          <KpiCard
            label="Remaining Balance"
            value="$200,000"
            subtitle="Due at delivery Q4 2025"
            data-ocid="panama.kpi.remaining"
          />
          <KpiCard
            label="Total Purchase Value"
            value="$485,000"
            subtitle="3 units — Playa Bonita"
            data-ocid="panama.kpi.purchase"
          />
          <KpiCard
            label="Projected Delivery Value"
            value="$650,000"
            subtitle="Conservative estimate"
            trend="up"
            trendLabel="+34% gain"
            data-ocid="panama.kpi.delivery_value"
          />
          <KpiCard
            label="Projected Appreciation"
            value="$165,000"
            subtitle="+34% at delivery"
            trend="up"
            trendLabel="Unrealized gain"
            data-ocid="panama.kpi.appreciation"
          />
          <KpiCard
            label="USD Currency Exposure"
            value="$485,000"
            subtitle="100% dollarized asset"
            data-ocid="panama.kpi.usd"
          />
          <KpiCard
            label="Construction Progress"
            value="62%"
            subtitle="Average across 3 units"
            data-ocid="panama.kpi.progress"
          />
          <KpiCard
            label="Expected Delivery"
            value="Q4 2025"
            subtitle="Developer timeline"
            data-ocid="panama.kpi.delivery"
          />
        </KpiGrid>
      </section>

      {/* ── Section 2: Unit-Level Tracking ──────────────────────────────────── */}
      <section data-ocid="panama.units_section">
        <SectionHeader title="Unit-Level Tracking" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {UNITS.map((unit, i) => (
            <div
              key={unit.id}
              className="card-elevated rounded-lg p-5 space-y-4"
              data-ocid={`panama.unit.${i + 1}`}
            >
              {/* Unit header */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display font-black text-base uppercase tracking-[0.1em] text-foreground">
                    Unit {unit.id}
                  </p>
                  <p className="text-[11px] font-display text-muted-foreground mt-0.5">
                    Floor {unit.floor} · {unit.tower} · {unit.size}
                  </p>
                </div>
                <span
                  className="text-[9px] font-display font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded"
                  style={{
                    background: "oklch(0.55 0.15 250 / 0.15)",
                    color: COLORS.neutral,
                    border: "1px solid oklch(0.55 0.15 250 / 0.25)",
                  }}
                >
                  Active
                </span>
              </div>

              {/* Unit financials */}
              <div className="space-y-2">
                {[
                  {
                    label: "Purchase Price",
                    value: unit.purchasePrice,
                    color: undefined,
                  },
                  {
                    label: "Capital Deployed",
                    value: unit.capitalDeployed,
                    color: COLORS.positive,
                  },
                  {
                    label: "Remaining Balance",
                    value: unit.remaining,
                    color: COLORS.warning,
                  },
                  {
                    label: "Expected Delivery",
                    value: unit.delivery,
                    color: undefined,
                  },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="flex justify-between items-center border-b border-border/15 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="text-[12px] font-display text-muted-foreground">
                      {label}
                    </span>
                    <span
                      className="text-[13px] font-display font-semibold"
                      style={{ color: color ?? "inherit" }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Construction progress */}
              <ProgressBar pct={unit.progress} label="Construction Progress" />
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 3: Payment Schedule ─────────────────────────────────────── */}
      <section data-ocid="panama.payment_section">
        <SectionHeader title="Payment Schedule" />

        {/* Capital deployed indicator */}
        <div className="card-elevated rounded-lg p-5 mb-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Capital Deployed vs Remaining
            </p>
            <p className="text-[12px] font-mono tabular-nums text-foreground">
              <span style={{ color: COLORS.positive }}>$285,000 paid</span>
              <span className="text-muted-foreground"> / </span>
              <span style={{ color: COLORS.warning }}>$200,000 remaining</span>
            </p>
          </div>
          <div className="h-3 rounded-full bg-muted/40 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${deployedPct}%`, background: COLORS.positive }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <p
              className="text-[11px] font-mono"
              style={{ color: COLORS.positive }}
            >
              {deployedPct}% deployed
            </p>
            <p className="text-[11px] font-mono text-muted-foreground">
              {100 - deployedPct}% pending
            </p>
          </div>
        </div>

        <div className="card-elevated rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-ocid="panama.payment_table">
            <thead>
              <tr
                className="border-b"
                style={{ borderColor: COLORS.goldBorder }}
              >
                {["Milestone", "Date", "Amount", "% of Total", "Status"].map(
                  (h) => (
                    <th
                      key={h}
                      className="py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {PAYMENT_SCHEDULE.map((row) => (
                <tr
                  key={row.milestone}
                  className="border-b border-border/15 hover:bg-muted/10 last:border-0"
                >
                  <td className="py-3 px-4 text-[13px] font-display font-semibold text-foreground">
                    {row.milestone}
                  </td>
                  <td className="py-3 px-4 text-[12px] font-mono text-muted-foreground">
                    {row.date}
                  </td>
                  <td className="py-3 px-4 text-[13px] font-mono tabular-nums text-foreground">
                    {row.amount}
                  </td>
                  <td className="py-3 px-4 text-[12px] font-mono text-muted-foreground">
                    {row.pct}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Section 4: Construction Progress ────────────────────────────────── */}
      <section data-ocid="panama.construction_section">
        <SectionHeader title="Construction Progress" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Overall progress card */}
          <div className="card-elevated rounded-lg p-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground mb-1">
                Overall Construction Progress
              </p>
              <div className="flex items-end gap-3 mb-4">
                <span
                  className="text-5xl font-display font-black tabular-nums leading-none"
                  style={{ color: COLORS.gold }}
                >
                  62%
                </span>
                <span className="text-sm font-body text-muted-foreground pb-1">
                  complete
                </span>
              </div>
              <div className="h-3 rounded-full bg-muted/40 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: "62%", background: COLORS.gold }}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Phase", value: "Structural Completion" },
                { label: "Developer", value: "Playa Bonita Dev." },
                { label: "Confidence", value: "High" },
                { label: "Delay Risk", value: "Low" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] font-display text-muted-foreground uppercase tracking-[0.1em]">
                    {label}
                  </p>
                  <p className="text-[13px] font-display font-semibold text-foreground">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Milestone cards */}
          <div className="card-elevated rounded-lg p-5 space-y-4">
            <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Milestone Tracker
            </p>
            {MILESTONES.map((m) => {
              const isDone = m.status === "Done";
              const isProgress = m.status === "In Progress";
              const barColor = isDone
                ? COLORS.positive
                : isProgress
                  ? COLORS.gold
                  : COLORS.secondary;
              const statusStyle = isDone
                ? { bg: "oklch(0.62 0.18 145 / 0.15)", color: COLORS.positive }
                : isProgress
                  ? { bg: COLORS.goldSubtle, color: COLORS.gold }
                  : { bg: "oklch(0.55 0 0 / 0.15)", color: COLORS.secondary };
              return (
                <div key={m.name} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-display text-foreground">
                      {m.name}
                    </span>
                    <span
                      className="text-[10px] font-display font-semibold px-2 py-0.5 rounded"
                      style={{
                        background: statusStyle.bg,
                        color: statusStyle.color,
                      }}
                    >
                      {m.status}
                    </span>
                  </div>
                  <ProgressBar pct={m.pct} color={barColor} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Capital deployment chart */}
        <div className="card-elevated rounded-lg p-5 mt-4">
          <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground mb-4">
            Capital Deployment Timeline
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={CAPITAL_CHART}
              margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.675 0.115 62 / 0.08)"
              />
              <XAxis
                dataKey="month"
                tick={{
                  fontSize: 11,
                  fill: COLORS.tick,
                  fontFamily: "var(--font-display)",
                }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                tick={{
                  fontSize: 11,
                  fill: COLORS.tick,
                  fontFamily: "var(--font-display)",
                }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                formatter={(v: number) => [
                  `$${v.toLocaleString()}`,
                  "Total Deployed",
                ]}
              />
              <Bar dataKey="deployed" radius={[4, 4, 0, 0]}>
                {CAPITAL_CHART.map((_entry, index) => (
                  <Cell
                    key={CAPITAL_CHART[index].month}
                    fill={
                      index === CAPITAL_CHART.length - 1
                        ? CHART_HEX.grey
                        : CHART_HEX.gold
                    }
                    fillOpacity={
                      index === CAPITAL_CHART.length - 1 ? 0.4 : 0.85
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p className="text-[11px] font-display text-muted-foreground mt-2 text-center">
            Last bar (Q4 '25) = final pending payment at delivery
          </p>
        </div>
      </section>

      {/* ── Section 5: Yield Projections ────────────────────────────────────── */}
      <section data-ocid="panama.yield_section">
        <SectionHeader title="Yield Projections (Post-Delivery)" />
        <div className="card-elevated rounded-lg p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {YIELD_METRICS.map(({ label, value, color }) => (
              <div
                key={label}
                className="flex justify-between items-center border-b border-border/15 pb-2.5 last:border-0"
              >
                <span className="text-[12px] font-display text-muted-foreground">
                  {label}
                </span>
                <span
                  className="text-[14px] font-display font-bold tabular-nums"
                  style={{ color }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 6: Value Appreciation Tracker ───────────────────────────── */}
      <section data-ocid="panama.appreciation_section">
        <SectionHeader title="Value Appreciation Tracker" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {APPRECIATION.map(({ label, value, color }) => (
            <div key={label} className="card-elevated rounded-lg p-4">
              <p className="text-[11px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-1">
                {label}
              </p>
              <p
                className="text-xl font-display font-bold tabular-nums"
                style={{ color: color ?? "inherit" }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 7: Exit Scenarios ────────────────────────────────────────── */}
      <section data-ocid="panama.exit_section">
        <SectionHeader title="Exit Scenario Simulator" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXIT_SCENARIOS.map((s, i) => (
            <div
              key={s.label}
              className="card-elevated rounded-lg p-5 space-y-4"
              data-ocid={`panama.exit_scenario.${i + 1}`}
            >
              <div>
                <p className="font-display font-black text-[13px] uppercase tracking-[0.08em] text-foreground leading-tight">
                  {s.label}
                </p>
                <p className="text-[11px] font-display text-muted-foreground mt-0.5">
                  {s.timeline}
                </p>
              </div>
              <div className="space-y-2">
                {[
                  { l: "Estimated Value", v: s.value },
                  { l: "Estimated Profit", v: s.profit, c: COLORS.positive },
                  { l: "Estimated IRR", v: s.irr, c: COLORS.positive },
                  { l: "Equity Multiple", v: s.multiple, c: COLORS.gold },
                ].map(({ l, v, c }) => (
                  <div
                    key={l}
                    className="flex justify-between border-b border-border/15 pb-1.5 last:border-0 last:pb-0"
                  >
                    <span className="text-[11px] font-display text-muted-foreground">
                      {l}
                    </span>
                    <span
                      className="text-[13px] font-display font-bold tabular-nums"
                      style={{ color: c ?? "inherit" }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 8: Delivery Risk Dashboard ──────────────────────────────── */}
      <section data-ocid="panama.risk_section">
        <SectionHeader title="Delivery Risk Dashboard" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Expected Completion",
              value: "Q4 2025",
              badge: undefined,
            },
            {
              label: "Delay Risk",
              value: "Low",
              badge: {
                bg: "oklch(0.62 0.18 145 / 0.15)",
                color: COLORS.positive,
              },
            },
            {
              label: "Developer Confidence",
              value: "High",
              badge: {
                bg: "oklch(0.62 0.18 145 / 0.15)",
                color: COLORS.positive,
              },
            },
            {
              label: "Construction Stage",
              value: "On Track",
              badge: { bg: COLORS.goldSubtle, color: COLORS.gold },
            },
          ].map(({ label, value, badge }) => (
            <div
              key={label}
              className="card-elevated rounded-lg p-4"
              data-ocid="panama.risk_card"
            >
              <p className="text-[11px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2">
                {label}
              </p>
              {badge ? (
                <span
                  className="text-[13px] font-display font-bold px-3 py-1 rounded"
                  style={{ background: badge.bg, color: badge.color }}
                >
                  {value}
                </span>
              ) : (
                <p
                  className="text-xl font-display font-bold"
                  style={{ color: COLORS.gold }}
                >
                  {value}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 9: Currency & Portfolio Contribution ─────────────────────── */}
      <section data-ocid="panama.portfolio_section">
        <SectionHeader title="Currency & Portfolio Contribution" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: "Currency Exposure",
              main: "100% USD",
              sub: "Fully dollarized preconstruction asset",
              color: COLORS.neutral,
            },
            {
              title: "Country Allocation",
              main: "Panama",
              sub: "Central American real estate exposure",
              color: COLORS.gold,
            },
            {
              title: "Portfolio Role",
              main: "Growth + USD Hedge",
              sub: "Capital appreciation + USD diversification",
              color: COLORS.gold,
            },
          ].map(({ title, main, sub, color }) => (
            <div
              key={title}
              className="card-elevated rounded-lg p-5"
              data-ocid="panama.portfolio_contribution_card"
            >
              <p className="text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground mb-2">
                {title}
              </p>
              <p
                className="text-lg font-display font-black uppercase tracking-[0.08em] leading-tight mb-1"
                style={{ color }}
              >
                {main}
              </p>
              <p className="text-[12px] font-body text-muted-foreground">
                {sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Panama Asset Forecast Summary callout ───────────────────────────── */}
      <div
        className="rounded-lg p-6"
        style={{
          background: COLORS.goldSubtle,
          border: `1px solid ${COLORS.goldBorder}`,
        }}
        data-ocid="panama.forecast_summary"
      >
        <p className="text-[10px] font-display font-bold uppercase tracking-[0.18em] text-muted-foreground mb-2">
          Panama Asset Forecast Summary
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Capital Deployed", value: "$285,000" },
            { label: "Projected Delivery Value", value: "$650,000" },
            { label: "Projected Stabilized Income", value: "$81,936/yr" },
            { label: "Projected Long-Term Return", value: "2.65x / 16% IRR" },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-[11px] font-display text-muted-foreground mb-0.5">
                {label}
              </p>
              <p
                className="text-[15px] font-display font-bold tabular-nums"
                style={{ color: COLORS.gold }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
        <p className="text-[12px] font-body text-muted-foreground mt-4">
          Playa Bonita units are positioned as an institutional-grade
          international preconstruction investment — USD-denominated, managed
          rental program post-delivery, core to Victorium Capital's USD
          diversification and growth strategy.
        </p>
      </div>
    </PageWrapper>
  );
}
