import { j as jsxRuntimeExports, C as COLORS, i as TOOLTIP_STYLE, aF as CHART_HEX, Z as Zap } from "./index-D0QawFnN.js";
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
function ProgressRow({ label, pct, status }) {
  const statusColors = {
    done: { bg: COLORS.positiveSubtle, color: COLORS.positive, label: "Done" },
    progress: {
      bg: COLORS.warningSubtle,
      color: COLORS.warning,
      label: "In Progress"
    },
    pending: {
      bg: "oklch(0.55 0 0 / 0.15)",
      color: COLORS.secondary,
      label: "Not Started"
    }
  };
  const sc = statusColors[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-[10px] font-display font-bold px-2 py-0.5 rounded shrink-0",
          style: { background: sc.bg, color: sc.color },
          children: sc.label
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold-fill", style: { width: `${pct}%` } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: "text-right text-[10px] font-mono tabular-nums",
        style: { color: COLORS.goldDim },
        children: [
          pct,
          "%"
        ]
      }
    )
  ] });
}
function RowItem({ label, value, color, bold }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-b border-border/10 pb-2 last:border-0 last:pb-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: `text-[13px] font-display tabular-nums ${bold ? "font-bold" : "font-semibold"}`,
        style: { color: color ?? "oklch(var(--foreground))" },
        children: value
      }
    )
  ] });
}
const MILESTONES = [
  { label: "Planning & Permits", pct: 100, status: "done" },
  { label: "Structural Work", pct: 100, status: "done" },
  { label: "Plumbing & Electrical", pct: 100, status: "done" },
  { label: "Interior Finishing", pct: 65, status: "progress" },
  { label: "Furniture & Setup", pct: 0, status: "pending" },
  { label: "STR Licensing", pct: 0, status: "pending" }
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
    isOwner: true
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
    isOwner: false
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
    isOwner: false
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
    isOwner: false
  }
];
const EXPENSES = [
  { label: "Utilities", value: "$280" },
  { label: "Cleaning", value: "$420" },
  { label: "Maintenance", value: "$180" },
  { label: "Property Tax (IMI)", value: "$95" },
  { label: "Insurance", value: "$145" },
  { label: "Platform Commissions (Airbnb/Booking 15%)", value: "$885" },
  { label: "Management Fee (10%)", value: "$590" }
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
  { month: "Dec", revenue: 2968 }
];
const EXIT_SCENARIOS = [
  {
    scenario: "Sell After Renovation",
    value: "$350,000",
    profit: "$87,000",
    irr: "28%",
    multiple: "1.44×",
    color: COLORS.neutral
  },
  {
    scenario: "Sell After Stabilization",
    value: "$420,000",
    profit: "$157,000",
    irr: "24%",
    multiple: "1.60×",
    color: COLORS.positive
  },
  {
    scenario: "Long-Term STR Hold (5yr)",
    value: "$480,000",
    profit: "$190,560 total return",
    irr: "18%",
    multiple: "2.73×",
    color: COLORS.gold
  }
];
const DEMAND_INDICATORS = [
  { label: "Tourism Demand", value: "Strong", color: COLORS.positive },
  {
    label: "Seasonality Sensitivity",
    value: "Moderate",
    color: COLORS.warning
  },
  { label: "Occupancy Stability", value: "High", color: COLORS.positive },
  { label: "Revenue Volatility", value: "Low–Medium", color: COLORS.positive }
];
function MadeiraPage() {
  const statusBadges = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1",
        style: {
          background: COLORS.warningSubtle,
          color: COLORS.warning,
          border: "1px solid oklch(0.68 0.17 70 / 0.3)"
        },
        children: "Under Renovation"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1",
        style: {
          background: COLORS.goldSubtle,
          color: COLORS.gold,
          border: `1px solid ${COLORS.goldBorder}`
        },
        children: "Lifestyle + STR Cashflow Asset"
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "madeira.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "🇵🇹 Madeira — STR Portfolio",
        subtitle: "Value-Add Conversion · Calheta, Madeira · Status: Under Renovation",
        backLink: { to: "/portfolio", label: "Portfolio" },
        actions: statusBadges
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.overview_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Property Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(KpiGrid, { cols: 4, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Purchase Price",
            value: "$185,000",
            subtitle: "Acquisition cost"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Renovation Budget",
            value: "$78,000",
            subtitle: "Total planned"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Total Capital Deployed",
            value: "$195,000",
            subtitle: "All-in to date",
            trend: "down",
            trendLabel: "Capital at risk"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Current Valuation",
            value: "$320,000",
            subtitle: "Current market est.",
            trend: "up",
            trendLabel: "+72% from purchase",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Projected Stabilized Value",
            value: "$420,000",
            subtitle: "After full STR stabilization",
            trend: "up",
            trendLabel: "Post-stabilization",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Equity Created",
            value: "$125,000",
            subtitle: "Unrealized gain",
            trend: "up",
            trendLabel: "Unrealized gain",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Renovation Progress",
            value: "68%",
            subtitle: "Overall completion",
            trend: "neutral",
            trendLabel: "In progress"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Completion Date",
            value: "Q3 2025",
            subtitle: "Estimated target"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.renovation_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Renovation Progress" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground", children: "Budget Overview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Total Renovation Budget", value: "$78,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RowItem,
            {
              label: "Budget Spent to Date",
              value: "$53,000",
              color: COLORS.warning
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Remaining Budget", value: "$25,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Completion Target", value: "Q3 2025" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold h-[6px] rounded", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "progress-gold-fill h-full rounded",
                style: { width: "68%" }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[11px] font-mono tabular-nums", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "$53K spent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: COLORS.gold }, children: "68% complete" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground", children: "Milestone Tracker" }),
          MILESTONES.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProgressRow,
            {
              label: m.label,
              pct: m.pct,
              status: m.status
            },
            m.label
          ))
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.units_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Unit-Level Performance (Projected — Stabilized)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "madeira.units_table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "tr",
          {
            className: "border-b",
            style: { borderColor: COLORS.goldBorder },
            children: [
              "Unit",
              "Size",
              "Beds",
              "Occupancy",
              "ADR",
              "Monthly Revenue",
              "Monthly Costs",
              "Monthly NOI"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.1em] text-muted-foreground whitespace-nowrap",
                children: h
              },
              h
            ))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          UNITS.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border/10 hover:bg-muted/20 last:border-0",
              "data-ocid": `madeira.unit.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 font-display font-semibold text-sm text-foreground whitespace-nowrap", children: u.id }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm text-muted-foreground", children: u.size }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm text-muted-foreground", children: u.beds }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm font-mono tabular-nums text-foreground", children: u.occupancy }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm font-mono tabular-nums text-foreground", children: u.adr }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "py-3 px-4 text-sm font-mono tabular-nums",
                    style: { color: u.isOwner ? void 0 : COLORS.positive },
                    children: u.revenue
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "py-3 px-4 text-sm font-mono tabular-nums",
                    style: { color: u.isOwner ? void 0 : COLORS.negative },
                    children: u.costs
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "py-3 px-4 text-sm font-mono tabular-nums font-bold",
                    style: { color: u.isOwner ? void 0 : COLORS.positive },
                    children: u.noi
                  }
                )
              ]
            },
            u.id
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-t",
              style: {
                borderColor: COLORS.goldBorder,
                background: COLORS.goldSubtle
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 5,
                    className: "py-3 px-4 text-[11px] font-display font-bold uppercase tracking-[0.1em]",
                    style: { color: COLORS.gold },
                    children: "Total (3 Rental Units)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "py-3 px-4 text-sm font-mono tabular-nums font-bold",
                    style: { color: COLORS.positive },
                    children: "$7,199/mo"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "py-3 px-4 text-sm font-mono tabular-nums font-bold",
                    style: { color: COLORS.negative },
                    children: "$2,040/mo"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "py-3 px-4 text-sm font-mono tabular-nums font-bold",
                    style: { color: COLORS.gold },
                    children: "$4,914/mo"
                  }
                )
              ]
            }
          )
        ] })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.analytics_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "STR Analytics Projections (Annual — Stabilized)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(KpiGrid, { cols: 5, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Annual Gross Income",
            value: "$58,968",
            subtitle: "3 units · 75% occ.",
            trend: "up",
            trendLabel: "Projected",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Annual Operating Costs",
            value: "$20,856",
            subtitle: "All units combined",
            trend: "down",
            trendLabel: "Total opex"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Annual NOI",
            value: "$38,112",
            subtitle: "Net operating income",
            trend: "up",
            trendLabel: "After opex",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Net Yield",
            value: "19.5%",
            subtitle: "On capital deployed",
            trend: "up",
            trendLabel: "Annualised",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Cash-on-Cash Return",
            value: "23.4%",
            subtitle: "Annualised",
            trend: "up",
            trendLabel: "On invested capital",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(KpiCard, { label: "ADR Range", value: "$95–$130", subtitle: "By unit type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Occupancy Target",
            value: "75%",
            subtitle: "Annual average"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Peak Season Premium",
            value: "+40%",
            subtitle: "Jun–Sep uplift",
            trend: "up",
            trendLabel: "Peak boost"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Off-Season Discount",
            value: "-25%",
            subtitle: "Nov–Feb adjustment",
            trend: "down",
            trendLabel: "Seasonal adj."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Projected Monthly NOI",
            value: "$4,914",
            subtitle: "Combined all rental units",
            trend: "up",
            trendLabel: "Stabilized",
            valueColor: "gold"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.expenses_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Monthly Expense Tracker" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5 space-y-2.5", children: [
          EXPENSES.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label, value }, label)),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "pt-3 border-t",
              style: { borderColor: COLORS.goldBorder },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display font-bold uppercase tracking-[0.1em] text-foreground", children: "Total Monthly Costs" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-base font-display font-black tabular-nums",
                    style: { color: COLORS.negative },
                    children: "$2,595"
                  }
                )
              ] })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.refinance_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Refinancing Readiness" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5 space-y-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Purchase Price", value: "$185,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Renovation Investment", value: "$78,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Total Capital Deployed", value: "$263,000", bold: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RowItem,
            {
              label: "Projected Stabilized Value",
              value: "$420,000",
              color: COLORS.positive,
              bold: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Expected Refinance LTV", value: "65%" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RowItem,
            {
              label: "Estimated Refinance Amount",
              value: "$273,000",
              color: COLORS.neutral
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RowItem,
            {
              label: "Current Equity",
              value: "$125,000",
              color: COLORS.positive
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "pt-3 border-t",
              style: { borderColor: COLORS.goldBorder },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display font-bold uppercase tracking-[0.1em] text-foreground", children: "Projected Capital Release" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-base font-display font-black tabular-nums",
                      style: { color: COLORS.gold },
                      children: "$10,000"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground", children: "Refinance Readiness" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold h-[5px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "progress-gold-fill h-full",
                      style: { width: "55%" }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono tabular-nums text-muted-foreground", children: "55% — Under Renovation · Ready at stabilization (est. Q3 2025)" })
                ] })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.seasonality_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Monthly Revenue Seasonality (Projected)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mb-4 text-[11px] font-display text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Total Projected Annual Revenue:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: COLORS.positive }, children: "$58,968" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Peak: Jun–Sep" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Off-season: Nov–Feb" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          BarChart,
          {
            data: SEASONALITY_DATA,
            margin: { top: 8, right: 8, left: 0, bottom: 0 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CartesianGrid,
                {
                  strokeDasharray: "3 3",
                  stroke: "oklch(0.3 0 0 / 0.2)",
                  vertical: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                XAxis,
                {
                  dataKey: "month",
                  tick: {
                    fill: COLORS.tick,
                    fontSize: 11,
                    fontFamily: "var(--font-display)"
                  },
                  axisLine: false,
                  tickLine: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                YAxis,
                {
                  tickFormatter: (v) => `$${(v / 1e3).toFixed(1)}k`,
                  tick: {
                    fill: COLORS.tick,
                    fontSize: 11,
                    fontFamily: "var(--font-display)"
                  },
                  axisLine: false,
                  tickLine: false,
                  width: 48
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: TOOLTIP_STYLE,
                  cursor: { fill: "oklch(0.675 0.115 62 / 0.06)" },
                  formatter: (value) => [
                    `$${value.toLocaleString()}`,
                    "Revenue"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "revenue", radius: [3, 3, 0, 0], children: SEASONALITY_DATA.map((entry) => {
                const isPeak = ["Jun", "Jul", "Aug", "Sep"].includes(
                  entry.month
                );
                const isOffSeason = ["Nov", "Dec", "Jan", "Feb"].includes(
                  entry.month
                );
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Cell,
                  {
                    fill: isPeak ? CHART_HEX.gold : isOffSeason ? CHART_HEX.blue : CHART_HEX.green
                  },
                  entry.month
                );
              }) })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mt-3 text-[11px] font-display text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2.5 h-2.5 rounded-sm inline-block",
                style: { background: CHART_HEX.gold }
              }
            ),
            "Peak Season (+40%)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2.5 h-2.5 rounded-sm inline-block",
                style: { background: CHART_HEX.green }
              }
            ),
            "Shoulder Season"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2.5 h-2.5 rounded-sm inline-block",
                style: { background: CHART_HEX.blue }
              }
            ),
            "Off-Season (-25%)"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.exit_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Exit Scenario Simulator" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: EXIT_SCENARIOS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-lg p-5 space-y-4",
          "data-ocid": `madeira.exit_scenario.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded",
                  style: { background: `${s.color}22`, color: s.color },
                  children: [
                    "Scenario ",
                    i + 1
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-[13px] uppercase tracking-[0.06em] text-foreground leading-tight mt-2", children: s.scenario })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RowItem, { label: "Estimated Value", value: s.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                RowItem,
                {
                  label: "Estimated Profit",
                  value: s.profit,
                  color: COLORS.positive
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                RowItem,
                {
                  label: "Estimated IRR",
                  value: s.irr,
                  color: COLORS.positive,
                  bold: true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                RowItem,
                {
                  label: "Equity Multiple",
                  value: s.multiple,
                  color: s.color,
                  bold: true
                }
              )
            ] })
          ]
        },
        s.scenario
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.demand_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Tourism & Demand Indicators" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: DEMAND_INDICATORS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-lg p-4 text-center space-y-1.5",
          "data-ocid": "madeira.demand_indicator",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-muted-foreground", children: d.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-lg font-display font-black",
                style: { color: d.color },
                children: d.value
              }
            )
          ]
        },
        d.label
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "mt-4 rounded-lg p-4 flex items-center gap-3",
          style: {
            background: COLORS.neutralSubtle,
            border: "1px solid oklch(0.55 0.15 250 / 0.25)"
          },
          "data-ocid": "madeira.strategy_badge",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 shrink-0", style: { color: COLORS.neutral } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-[0.12em] text-muted-foreground", children: "Active Rental Strategy" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-[14px] font-display font-bold",
                  style: { color: COLORS.neutral },
                  children: "Hybrid STR + MTR"
                }
              )
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "madeira.summary_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Madeira Asset Performance Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(KpiGrid, { cols: 4, className: "mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "YTD Capital Deployed",
            value: "$195,000",
            subtitle: "As of current phase",
            trend: "down",
            trendLabel: "Capital deployed"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Proj. Annual NOI (Stabilized)",
            value: "$38,112",
            subtitle: "All 3 rental units",
            trend: "up",
            trendLabel: "Stabilized NOI",
            valueColor: "gold"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "EUR Currency Exposure",
            value: "$320,000",
            subtitle: "Current valuation",
            trend: "neutral",
            trendLabel: "EUR asset"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Proj. Monthly NOI",
            value: "$4,914",
            subtitle: "Combined rental units",
            trend: "up",
            trendLabel: "Stabilized",
            valueColor: "gold"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg p-5 flex flex-col sm:flex-row sm:items-center gap-4",
          style: {
            background: COLORS.goldSubtle,
            border: `1px solid ${COLORS.goldBorder}`
          },
          "data-ocid": "madeira.role_callout",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-bold uppercase tracking-[0.18em] text-muted-foreground mb-1", children: "Portfolio Classification" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-black text-xl uppercase tracking-[0.1em]",
                  style: { color: COLORS.gold },
                  children: "Lifestyle + STR Cashflow Asset"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1.5 font-body", children: "European value-add STR conversion with refinancing upside. EUR-denominated, Calheta, Madeira. Multi-unit conversion with Owner Unit + 3 short-term rental apartments." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-3xl font-display font-black tabular-nums",
                  style: { color: COLORS.positive },
                  children: "$420K"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground", children: "Proj. Stabilized Value" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm font-display font-bold",
                  style: { color: COLORS.positive },
                  children: "19.5% Net Yield"
                }
              )
            ] })
          ]
        }
      )
    ] })
  ] });
}
export {
  MadeiraPage
};
