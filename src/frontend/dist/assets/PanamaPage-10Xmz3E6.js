import { j as jsxRuntimeExports, C as COLORS, i as TOOLTIP_STYLE, aF as CHART_HEX } from "./index-D0QawFnN.js";
import { B as Badge } from "./badge-DUAH42l1.js";
import { K as KpiCard } from "./KpiCard-Bv6Z5S8m.js";
import { K as KpiGrid } from "./KpiGrid-CZwpwu6W.js";
import { P as PageHeader } from "./PageHeader-BSCzIq74.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { R as ResponsiveContainer, T as Tooltip, B as Bar, C as Cell } from "./generateCategoricalChart-DVM6_zNO.js";
import { B as BarChart } from "./BarChart-C5u22Dwo.js";
import { C as CartesianGrid } from "./CartesianGrid-DvAbJtRK.js";
import { X as XAxis, Y as YAxis } from "./YAxis-q5CndTrT.js";
import "./arrow-left-B6rZtesE.js";
function ProgressBar({ pct, label, color }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    label && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "p",
        {
          className: "text-[11px] font-mono tabular-nums",
          style: { color: color ?? COLORS.gold },
          children: [
            pct,
            "%"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full rounded-full transition-all duration-500",
        style: { width: `${pct}%`, background: color ?? COLORS.gold }
      }
    ) })
  ] });
}
function StatusBadge({ status }) {
  const styles = {
    Paid: { bg: "oklch(0.62 0.18 145 / 0.15)", color: COLORS.positive },
    Upcoming: { bg: "oklch(0.68 0.17 70 / 0.15)", color: COLORS.warning },
    Pending: { bg: "oklch(0.55 0.15 250 / 0.15)", color: COLORS.neutral }
  };
  const s = styles[status] ?? styles.Pending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "text-[11px] font-display font-semibold px-2.5 py-0.5 rounded",
      style: { background: s.bg, color: s.color },
      children: status
    }
  );
}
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
    delivery: "Q4 2025"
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
    delivery: "Q4 2025"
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
    delivery: "Q4 2025"
  }
];
const PAYMENT_SCHEDULE = [
  {
    milestone: "Initial Deposit",
    date: "Aug 2022",
    amount: "$28,500",
    status: "Paid",
    pct: "5.9%"
  },
  {
    milestone: "20% Milestone",
    date: "Mar 2023",
    amount: "$58,000",
    status: "Paid",
    pct: "12.0%"
  },
  {
    milestone: "30% Construction",
    date: "Dec 2023",
    amount: "$87,000",
    status: "Paid",
    pct: "17.9%"
  },
  {
    milestone: "40% Completion",
    date: "Sep 2024",
    amount: "$111,500",
    status: "Paid",
    pct: "23.0%"
  },
  {
    milestone: "Final Payment at Delivery",
    date: "Q4 2025",
    amount: "$200,000",
    status: "Pending",
    pct: "41.2%"
  }
];
const MILESTONES = [
  { name: "Foundation", status: "Done", pct: 100 },
  { name: "Structural Frame", status: "Done", pct: 100 },
  { name: "External Facade", status: "In Progress", pct: 80 },
  { name: "Internal Partitions", status: "In Progress", pct: 40 },
  { name: "Finishing", status: "Not Started", pct: 0 }
];
const YIELD_METRICS = [
  {
    label: "Expected Monthly Rent (avg/unit)",
    value: "$2,800",
    color: COLORS.gold
  },
  {
    label: "Expected Annual Gross Income (3 units)",
    value: "$100,800",
    color: COLORS.positive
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
    color: COLORS.gold
  }
];
const APPRECIATION = [
  { label: "Total Purchase Price", value: "$485,000", color: void 0 },
  {
    label: "Current Developer Valuation",
    value: "$520,000",
    color: COLORS.gold
  },
  {
    label: "Projected Delivery Value",
    value: "$650,000",
    color: COLORS.positive
  },
  {
    label: "Projected Stabilized Value",
    value: "$720,000",
    color: COLORS.positive
  },
  {
    label: "Equity Created at Delivery",
    value: "$165,000",
    color: COLORS.positive
  },
  {
    label: "Unrealized Gain (Post-Stabilization)",
    value: "$235,000",
    color: COLORS.gold
  }
];
const EXIT_SCENARIOS = [
  {
    label: "Sell at Delivery",
    timeline: "Q4 2025",
    value: "$650,000",
    profit: "$165,000",
    irr: "22%",
    multiple: "1.58x"
  },
  {
    label: "Sell After Stabilization",
    timeline: "+2 years",
    value: "$720,000",
    profit: "$235,000",
    irr: "19%",
    multiple: "1.82x"
  },
  {
    label: "Long-Term Hold",
    timeline: "5 years",
    value: "$820,000",
    profit: "$469,680",
    irr: "16%",
    multiple: "2.65x"
  }
];
const CAPITAL_CHART = [
  { month: "Aug '22", deployed: 28500, label: "Initial Deposit" },
  { month: "Mar '23", deployed: 86500, label: "+20% Milestone" },
  { month: "Dec '23", deployed: 173500, label: "+30% Construction" },
  { month: "Sep '24", deployed: 285e3, label: "+40% Completion" },
  { month: "Q4 '25", deployed: 485e3, label: "Final Payment" }
];
function PanamaPage() {
  const capitalDeployed = 285e3;
  const totalPurchase = 485e3;
  const deployedPct = Math.round(capitalDeployed / totalPurchase * 100);
  const statusBadges = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1",
        style: {
          background: COLORS.goldSubtle,
          color: COLORS.gold,
          border: `1px solid ${COLORS.goldBorder}`
        },
        children: "Growth + USD Hedge Asset"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1",
        style: {
          background: "oklch(0.55 0.15 250 / 0.15)",
          color: COLORS.neutral,
          border: "1px solid oklch(0.55 0.15 250 / 0.3)"
        },
        children: "Under Construction"
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "panama.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "🇵🇦 Panama — Playa Bonita",
        subtitle: "Preconstruction Investment · Status: Under Construction",
        backLink: { to: "/portfolio", label: "Portfolio" },
        actions: statusBadges
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.kpi_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Investment Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(KpiGrid, { cols: 4, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Total Capital Deployed",
            value: "$285,000",
            subtitle: "58.8% of purchase",
            valueColor: "gold",
            "data-ocid": "panama.kpi.deployed"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Remaining Balance",
            value: "$200,000",
            subtitle: "Due at delivery Q4 2025",
            "data-ocid": "panama.kpi.remaining"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Total Purchase Value",
            value: "$485,000",
            subtitle: "3 units — Playa Bonita",
            "data-ocid": "panama.kpi.purchase"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Projected Delivery Value",
            value: "$650,000",
            subtitle: "Conservative estimate",
            trend: "up",
            trendLabel: "+34% gain",
            "data-ocid": "panama.kpi.delivery_value"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Projected Appreciation",
            value: "$165,000",
            subtitle: "+34% at delivery",
            trend: "up",
            trendLabel: "Unrealized gain",
            "data-ocid": "panama.kpi.appreciation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "USD Currency Exposure",
            value: "$485,000",
            subtitle: "100% dollarized asset",
            "data-ocid": "panama.kpi.usd"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Construction Progress",
            value: "62%",
            subtitle: "Average across 3 units",
            "data-ocid": "panama.kpi.progress"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Expected Delivery",
            value: "Q4 2025",
            subtitle: "Developer timeline",
            "data-ocid": "panama.kpi.delivery"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.units_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Unit-Level Tracking" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: UNITS.map((unit, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-lg p-5 space-y-4",
          "data-ocid": `panama.unit.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-black text-base uppercase tracking-[0.1em] text-foreground", children: [
                  "Unit ",
                  unit.id
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] font-display text-muted-foreground mt-0.5", children: [
                  "Floor ",
                  unit.floor,
                  " · ",
                  unit.tower,
                  " · ",
                  unit.size
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[9px] font-display font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded",
                  style: {
                    background: "oklch(0.55 0.15 250 / 0.15)",
                    color: COLORS.neutral,
                    border: "1px solid oklch(0.55 0.15 250 / 0.25)"
                  },
                  children: "Active"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
              {
                label: "Purchase Price",
                value: unit.purchasePrice,
                color: void 0
              },
              {
                label: "Capital Deployed",
                value: unit.capitalDeployed,
                color: COLORS.positive
              },
              {
                label: "Remaining Balance",
                value: unit.remaining,
                color: COLORS.warning
              },
              {
                label: "Expected Delivery",
                value: unit.delivery,
                color: void 0
              }
            ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between items-center border-b border-border/15 pb-1.5 last:border-0 last:pb-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-muted-foreground", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[13px] font-display font-semibold",
                      style: { color: color ?? "inherit" },
                      children: value
                    }
                  )
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { pct: unit.progress, label: "Construction Progress" })
          ]
        },
        unit.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.payment_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Payment Schedule" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground", children: "Capital Deployed vs Remaining" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12px] font-mono tabular-nums text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: COLORS.positive }, children: "$285,000 paid" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: " / " }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: COLORS.warning }, children: "$200,000 remaining" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full rounded-full",
            style: { width: `${deployedPct}%`, background: COLORS.positive }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-[11px] font-mono",
              style: { color: COLORS.positive },
              children: [
                deployedPct,
                "% deployed"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] font-mono text-muted-foreground", children: [
            100 - deployedPct,
            "% pending"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "panama.payment_table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "tr",
          {
            className: "border-b",
            style: { borderColor: COLORS.goldBorder },
            children: ["Milestone", "Date", "Amount", "% of Total", "Status"].map(
              (h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground",
                  children: h
                },
                h
              )
            )
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: PAYMENT_SCHEDULE.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border/15 hover:bg-muted/10 last:border-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-[13px] font-display font-semibold text-foreground", children: row.milestone }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-[12px] font-mono text-muted-foreground", children: row.date }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-[13px] font-mono tabular-nums text-foreground", children: row.amount }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-[12px] font-mono text-muted-foreground", children: row.pct }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.status }) })
            ]
          },
          row.milestone
        )) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.construction_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Construction Progress" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-6 flex flex-col justify-between gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground mb-1", children: "Overall Construction Progress" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-5xl font-display font-black tabular-nums leading-none",
                  style: { color: COLORS.gold },
                  children: "62%"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-muted-foreground pb-1", children: "complete" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 rounded-full bg-muted/40 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full",
                style: { width: "62%", background: COLORS.gold }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
            { label: "Phase", value: "Structural Completion" },
            { label: "Developer", value: "Playa Bonita Dev." },
            { label: "Confidence", value: "High" },
            { label: "Delay Risk", value: "Low" }
          ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display text-muted-foreground uppercase tracking-[0.1em]", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-display font-semibold text-foreground", children: value })
          ] }, label)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground", children: "Milestone Tracker" }),
          MILESTONES.map((m) => {
            const isDone = m.status === "Done";
            const isProgress = m.status === "In Progress";
            const barColor = isDone ? COLORS.positive : isProgress ? COLORS.gold : COLORS.secondary;
            const statusStyle = isDone ? { bg: "oklch(0.62 0.18 145 / 0.15)", color: COLORS.positive } : isProgress ? { bg: COLORS.goldSubtle, color: COLORS.gold } : { bg: "oklch(0.55 0 0 / 0.15)", color: COLORS.secondary };
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-foreground", children: m.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[10px] font-display font-semibold px-2 py-0.5 rounded",
                    style: {
                      background: statusStyle.bg,
                      color: statusStyle.color
                    },
                    children: m.status
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { pct: m.pct, color: barColor })
            ] }, m.name);
          })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground mb-4", children: "Capital Deployment Timeline" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          BarChart,
          {
            data: CAPITAL_CHART,
            margin: { top: 4, right: 16, left: 0, bottom: 4 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  stroke: "oklch(0.675 0.115 62 / 0.08)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "month",
                  tick: {
                    fontSize: 11,
                    fill: COLORS.tick,
                    fontFamily: "var(--font-display)"
                  },
                  axisLine: false,
                  tickLine: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tickFormatter: (v) => `$${(v / 1e3).toFixed(0)}k`,
                  tick: {
                    fontSize: 11,
                    fill: COLORS.tick,
                    fontFamily: "var(--font-display)"
                  },
                  axisLine: false,
                  tickLine: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: TOOLTIP_STYLE,
                  formatter: (v) => [
                    `$${v.toLocaleString()}`,
                    "Total Deployed"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "deployed", radius: [4, 4, 0, 0], children: CAPITAL_CHART.map((_entry, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Cell,
                {
                  fill: index === CAPITAL_CHART.length - 1 ? CHART_HEX.grey : CHART_HEX.gold,
                  fillOpacity: index === CAPITAL_CHART.length - 1 ? 0.4 : 0.85
                },
                CAPITAL_CHART[index].month
              )) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground mt-2 text-center", children: "Last bar (Q4 '25) = final pending payment at delivery" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.yield_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Yield Projections (Post-Delivery)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3", children: YIELD_METRICS.map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex justify-between items-center border-b border-border/15 pb-2.5 last:border-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-muted-foreground", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[14px] font-display font-bold tabular-nums",
                style: { color },
                children: value
              }
            )
          ]
        },
        label
      )) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.appreciation_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Value Appreciation Tracker" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: APPRECIATION.map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-1", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xl font-display font-bold tabular-nums",
            style: { color: color ?? "inherit" },
            children: value
          }
        )
      ] }, label)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.exit_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Exit Scenario Simulator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: EXIT_SCENARIOS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-lg p-5 space-y-4",
          "data-ocid": `panama.exit_scenario.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-[13px] uppercase tracking-[0.08em] text-foreground leading-tight", children: s.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground mt-0.5", children: s.timeline })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
              { l: "Estimated Value", v: s.value },
              { l: "Estimated Profit", v: s.profit, c: COLORS.positive },
              { l: "Estimated IRR", v: s.irr, c: COLORS.positive },
              { l: "Equity Multiple", v: s.multiple, c: COLORS.gold }
            ].map(({ l, v, c }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between border-b border-border/15 pb-1.5 last:border-0 last:pb-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-display text-muted-foreground", children: l }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-[13px] font-display font-bold tabular-nums",
                      style: { color: c ?? "inherit" },
                      children: v
                    }
                  )
                ]
              },
              l
            )) })
          ]
        },
        s.label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.risk_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Delivery Risk Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
        {
          label: "Expected Completion",
          value: "Q4 2025",
          badge: void 0
        },
        {
          label: "Delay Risk",
          value: "Low",
          badge: {
            bg: "oklch(0.62 0.18 145 / 0.15)",
            color: COLORS.positive
          }
        },
        {
          label: "Developer Confidence",
          value: "High",
          badge: {
            bg: "oklch(0.62 0.18 145 / 0.15)",
            color: COLORS.positive
          }
        },
        {
          label: "Construction Stage",
          value: "On Track",
          badge: { bg: COLORS.goldSubtle, color: COLORS.gold }
        }
      ].map(({ label, value, badge }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-lg p-4",
          "data-ocid": "panama.risk_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground mb-2", children: label }),
            badge ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-[13px] font-display font-bold px-3 py-1 rounded",
                style: { background: badge.bg, color: badge.color },
                children: value
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xl font-display font-bold",
                style: { color: COLORS.gold },
                children: value
              }
            )
          ]
        },
        label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "panama.portfolio_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Currency & Portfolio Contribution" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
        {
          title: "Currency Exposure",
          main: "100% USD",
          sub: "Fully dollarized preconstruction asset",
          color: COLORS.neutral
        },
        {
          title: "Country Allocation",
          main: "Panama",
          sub: "Central American real estate exposure",
          color: COLORS.gold
        },
        {
          title: "Portfolio Role",
          main: "Growth + USD Hedge",
          sub: "Capital appreciation + USD diversification",
          color: COLORS.gold
        }
      ].map(({ title, main, sub, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-lg p-5",
          "data-ocid": "panama.portfolio_contribution_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground mb-2", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-lg font-display font-black uppercase tracking-[0.08em] leading-tight mb-1",
                style: { color },
                children: main
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-body text-muted-foreground", children: sub })
          ]
        },
        title
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg p-6",
        style: {
          background: COLORS.goldSubtle,
          border: `1px solid ${COLORS.goldBorder}`
        },
        "data-ocid": "panama.forecast_summary",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold uppercase tracking-[0.18em] text-muted-foreground mb-2", children: "Panama Asset Forecast Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
            { label: "Capital Deployed", value: "$285,000" },
            { label: "Projected Delivery Value", value: "$650,000" },
            { label: "Projected Stabilized Income", value: "$81,936/yr" },
            { label: "Projected Long-Term Return", value: "2.65x / 16% IRR" }
          ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground mb-0.5", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[15px] font-display font-bold tabular-nums",
                style: { color: COLORS.gold },
                children: value
              }
            )
          ] }, label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-body text-muted-foreground mt-4", children: "Playa Bonita units are positioned as an institutional-grade international preconstruction investment — USD-denominated, managed rental program post-delivery, core to Victorium Capital's USD diversification and growth strategy." })
        ]
      }
    )
  ] });
}
export {
  PanamaPage
};
