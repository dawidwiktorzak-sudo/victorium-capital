import { j as jsxRuntimeExports, D as DollarSign, T as TrendingUp, B as Building2, C as COLORS, aF as CHART_HEX, i as TOOLTIP_STYLE, at as FileText, aG as Users } from "./index-D0QawFnN.js";
import { B as Badge } from "./badge-DUAH42l1.js";
import { K as KpiCard } from "./KpiCard-Bv6Z5S8m.js";
import { K as KpiGrid } from "./KpiGrid-CZwpwu6W.js";
import { P as PageHeader } from "./PageHeader-BSCzIq74.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { R as ResponsiveContainer, T as Tooltip, n as Legend, C as Cell } from "./generateCategoricalChart-DVM6_zNO.js";
import { A as AreaChart, a as Area } from "./AreaChart-BfdbhJBX.js";
import { C as CartesianGrid } from "./CartesianGrid-DvAbJtRK.js";
import { X as XAxis, Y as YAxis } from "./YAxis-q5CndTrT.js";
import { P as PieChart, a as Pie } from "./PieChart-Cee0nlB6.js";
import { C as CircleAlert } from "./circle-alert-D0UQDa8S.js";
import "./arrow-left-B6rZtesE.js";
function SBadge({
  status
}) {
  let bg = COLORS.positiveSubtle;
  let color = COLORS.positive;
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "text-[11px] font-display font-semibold px-2 py-0.5 rounded",
      style: { background: bg, color, border: `1px solid ${border}` },
      children: status
    }
  );
}
const UNITS = [
  {
    id: "unit-1",
    unit: "Apt 101",
    size: "68 m²",
    tenant: "Björn Sigurdsson",
    rent: "$1,200",
    leaseStart: "Jan 2023",
    leaseEnd: "Dec 2024",
    payment: "Current",
    occupancy: "Occupied"
  },
  {
    id: "unit-2",
    unit: "Apt 102",
    size: "72 m²",
    tenant: "Helga Magnúsdóttir",
    rent: "$1,350",
    leaseStart: "Mar 2023",
    leaseEnd: "Mar 2025",
    payment: "Current",
    occupancy: "Occupied"
  },
  {
    id: "unit-3",
    unit: "Apt 201",
    size: "65 m²",
    tenant: "Gunnar Þórsson",
    rent: "$1,100",
    leaseStart: "Jun 2023",
    leaseEnd: "Jun 2025",
    payment: "Current",
    occupancy: "Occupied"
  },
  {
    id: "unit-4",
    unit: "Apt 202",
    size: "58 m²",
    tenant: "—",
    rent: "$0",
    leaseStart: "—",
    leaseEnd: "—",
    payment: "—",
    occupancy: "Vacant"
  }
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
  { label: "Shared Building Costs", monthly: 140 }
];
const TOTAL_OPEX = OPERATING_COSTS.reduce((s, c) => s + c.monthly, 0);
const MAINTENANCE_LOG = [
  {
    date: "Mar 2025",
    unit: "Apt 302",
    issue: "Heating system service",
    cost: "$320",
    status: "Completed"
  },
  {
    date: "Feb 2025",
    unit: "Common",
    issue: "Snow removal & exterior upkeep",
    cost: "$130",
    status: "Completed"
  },
  {
    date: "Jan 2025",
    unit: "Apt 101",
    issue: "Window seal replacement",
    cost: "$160",
    status: "Completed"
  },
  {
    date: "Apr 2025",
    unit: "Apt 202",
    issue: "Full unit refresh (vacancy preparation)",
    cost: "$610",
    status: "In Progress"
  },
  {
    date: "May 2025",
    unit: "Common",
    issue: "Annual elevator safety inspection",
    cost: "$230",
    status: "Scheduled"
  },
  {
    date: "Jun 2025",
    unit: "All Units",
    issue: "Preventive plumbing check",
    cost: "$280",
    status: "Scheduled"
  }
];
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
  { month: "Apr", rent: 4800, noi: 3150 }
];
const EXPENSE_PIE = OPERATING_COSTS.map((c) => ({
  name: c.label,
  value: c.monthly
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
  "#5F5F5F"
];
function InfoRow({
  label,
  value,
  valueColor
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-2 border-b border-border/10 last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "text-[13px] font-display font-semibold text-right",
        style: { color: valueColor ?? "oklch(var(--foreground))" },
        children: value
      }
    )
  ] });
}
function IcelandPage() {
  const statusBadges = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1 border",
        style: {
          background: COLORS.positiveSubtle,
          color: COLORS.positive,
          border: "1px solid oklch(0.62 0.18 145 / 0.3)"
        },
        children: "Stabilized"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1 border",
        style: {
          background: COLORS.goldSubtle,
          color: COLORS.gold,
          border: `1px solid ${COLORS.goldBorder}`
        },
        children: "Stability Asset"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        className: "text-[10px] font-display font-bold uppercase tracking-[0.1em] px-3 py-1 border",
        style: {
          background: COLORS.neutralSubtle,
          color: COLORS.neutral,
          border: "1px solid oklch(0.55 0.15 250 / 0.3)"
        },
        children: "ISK / EUR"
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "iceland.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "🇮🇸 Iceland — Rental Portfolio",
        subtitle: "Reykjavík Residential · 4-unit stabilized rental building · Laugavegur District",
        backLink: { to: "/portfolio", label: "Portfolio" },
        actions: statusBadges
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.kpi_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Asset Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(KpiGrid, { cols: 5, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Monthly Gross Rent",
            value: "$4,800",
            subtitle: "3 occupied units",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4" }),
            valueColor: "gold",
            "data-ocid": "iceland.kpi.gross_rent"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Monthly OpEx",
            value: "$1,650",
            subtitle: "All cost categories",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
            valueColor: "white",
            "data-ocid": "iceland.kpi.opex"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Monthly NOI",
            value: "$3,150",
            subtitle: "Net Operating Income",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
            trend: "up",
            trendLabel: "+2.1% vs prior mo.",
            valueColor: "gold",
            "data-ocid": "iceland.kpi.noi"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Annual NOI",
            value: "$37,800",
            subtitle: "Projected full year",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BarChart3Icon, {}),
            valueColor: "gold",
            "data-ocid": "iceland.kpi.annual_noi"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Gross Yield",
            value: "5.8%",
            subtitle: "Annualised",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PercentIcon, {}),
            valueColor: "gold",
            "data-ocid": "iceland.kpi.gross_yield"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Net Yield",
            value: "3.8%",
            subtitle: "After OpEx",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(PercentIcon, {}),
            valueColor: "gold",
            "data-ocid": "iceland.kpi.net_yield"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Occupancy Rate",
            value: "92%",
            subtitle: "3 of 4 units",
            trend: "up",
            trendLabel: "Target: 95%",
            valueColor: "gold",
            "data-ocid": "iceland.kpi.occupancy"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "LTV",
            value: "43%",
            subtitle: "Loan-to-Value",
            valueColor: "white",
            "data-ocid": "iceland.kpi.ltv"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "DSCR",
            value: "1.8×",
            subtitle: "Debt Service Coverage",
            trend: "up",
            trendLabel: "Healthy coverage",
            valueColor: "gold",
            "data-ocid": "iceland.kpi.dscr"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Equity Value",
            value: "$680K",
            subtitle: "Current est. equity",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4" }),
            valueColor: "gold",
            "data-ocid": "iceland.kpi.equity"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.units_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Unit-Level Tracking" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", "data-ocid": "iceland.units_table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "tr",
          {
            className: "border-b",
            style: { borderColor: COLORS.goldBorder },
            children: [
              "Unit",
              "Size",
              "Tenant",
              "Monthly Rent",
              "Lease Start",
              "Lease End",
              "Payment",
              "Occupancy"
            ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: "py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground",
                children: h
              },
              h
            ))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: UNITS.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border/10 hover:bg-muted/20 transition-colors last:border-0",
            "data-ocid": `iceland.unit.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 font-display font-semibold text-sm text-foreground", children: u.unit }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm text-muted-foreground", children: u.size }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm text-foreground", children: u.tenant }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm font-mono tabular-nums text-foreground", children: u.rent }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm text-muted-foreground", children: u.leaseStart }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-sm text-muted-foreground", children: u.leaseEnd }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SBadge, { status: u.payment }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SBadge, { status: u.occupancy }) })
            ]
          },
          u.id
        )) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.costs_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Operating Costs Breakdown" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4",
              style: { color: COLORS.goldDim },
              children: "Monthly Cost Categories"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: OPERATING_COSTS.map(({ label, monthly }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between py-2 border-b border-border/10 last:border-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-muted-foreground", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[13px] font-mono tabular-nums font-semibold text-foreground", children: [
                  "$",
                  monthly.toLocaleString()
                ] })
              ]
            },
            label
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4",
                style: { color: COLORS.goldDim },
                children: "Cost Summary"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "Total Monthly OpEx",
                  value: `$${TOTAL_OPEX.toLocaleString()}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "Annual Operating Costs",
                  value: `$${(TOTAL_OPEX * 12).toLocaleString()}`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "OpEx as % of Gross Rent",
                  value: `${Math.round(TOTAL_OPEX / 4800 * 100)}%`
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "NOI (after OpEx)",
                  value: "$3,150 / mo",
                  valueColor: COLORS.positive
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "CapEx Reserve (included)", value: "Allocated" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-6 rounded-lg p-4",
              style: {
                background: COLORS.positiveSubtle,
                border: "1px solid oklch(0.62 0.18 145 / 0.25)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-1",
                    style: { color: COLORS.positive },
                    children: "Net Margin"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-2xl font-display font-black tabular-nums",
                    style: { color: COLORS.positive },
                    children: "65.6%"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: "NOI / Gross Rent ratio" })
              ]
            }
          )
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.loan_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Loan & Leverage" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Original Loan", value: "$720,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Current Balance", value: "$514,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Interest Rate", value: "3.2% (fixed)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Monthly Payment", value: "$2,400" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-3 border-b border-border/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-muted-foreground", children: "Principal / Interest Split" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display font-semibold text-foreground", children: "$1,600 / $800" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full overflow-hidden bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full",
                style: {
                  width: "66.7%",
                  background: `linear-gradient(to right, ${COLORS.positive}, ${COLORS.positiveBright})`
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] font-display",
                  style: { color: COLORS.positive },
                  children: "Principal 66.7%"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] font-display",
                  style: { color: COLORS.warning },
                  children: "Interest 33.3%"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "LTV", value: "43%", valueColor: COLORS.positive }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "DSCR", value: "1.8×", valueColor: COLORS.positive }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Remaining Term", value: "~22 years" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-4 rounded-lg p-4",
              style: {
                background: COLORS.goldSubtle,
                border: `1px solid ${COLORS.goldBorder}`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-1",
                    style: { color: COLORS.gold },
                    children: "Debt Status"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-base font-display font-bold",
                    style: { color: COLORS.gold },
                    children: "Performing · Low LTV · Healthy Coverage"
                  }
                )
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.equity_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Equity Growth" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Purchase Price", value: "$845,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Current Valuation", value: "$1,200,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: "Equity Created",
              value: "+$355,000",
              valueColor: COLORS.positive
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: "Appreciation",
              value: "+42% since acquisition",
              valueColor: COLORS.positive
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Value Per Unit (avg)", value: "$300,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Acquisition Date", value: "Q2 2021" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Hold Period", value: "~4 years" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-3 border-b border-border/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-display text-muted-foreground", children: "Equity vs Debt" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[12px] font-display font-semibold",
                  style: { color: COLORS.positive },
                  children: "57% equity"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 rounded-full overflow-hidden bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full rounded-full",
                style: {
                  width: "57%",
                  background: `linear-gradient(to right, ${COLORS.gold}, ${COLORS.positive})`
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] font-display",
                  style: { color: COLORS.gold },
                  children: "Equity $686K"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] font-display",
                  style: { color: COLORS.neutral },
                  children: "Debt $514K"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-4 rounded-lg p-4",
              style: {
                background: COLORS.positiveSubtle,
                border: "1px solid oklch(0.62 0.18 145 / 0.25)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-1",
                    style: { color: COLORS.positive },
                    children: "Equity IRR (est.)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-2xl font-display font-black tabular-nums",
                    style: { color: COLORS.positive },
                    children: "11.4%"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: "Blended appreciation + cash-on-cash" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.charts_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Performance Analytics" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4",
              style: { color: COLORS.goldDim },
              children: "Monthly Rent vs NOI — 12 Months"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            AreaChart,
            {
              data: RENT_NOI_TREND,
              margin: { top: 4, right: 4, left: -10, bottom: 0 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "gradRent", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "stop",
                      {
                        offset: "5%",
                        stopColor: CHART_HEX.gold,
                        stopOpacity: 0.3
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "stop",
                      {
                        offset: "95%",
                        stopColor: CHART_HEX.gold,
                        stopOpacity: 0
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "gradNOI", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "stop",
                      {
                        offset: "5%",
                        stopColor: CHART_HEX.green,
                        stopOpacity: 0.3
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "stop",
                      {
                        offset: "95%",
                        stopColor: CHART_HEX.green,
                        stopOpacity: 0
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CartesianGrid,
                  {
                    strokeDasharray: "3 3",
                    stroke: COLORS.borderDivider,
                    vertical: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    dataKey: "month",
                    tick: { fill: COLORS.tick, fontSize: 11 },
                    axisLine: false,
                    tickLine: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  YAxis,
                  {
                    tick: { fill: COLORS.tick, fontSize: 11 },
                    axisLine: false,
                    tickLine: false,
                    tickFormatter: (v) => `$${(v / 1e3).toFixed(1)}k`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    contentStyle: TOOLTIP_STYLE,
                    formatter: (v, name) => [
                      `$${v.toLocaleString()}`,
                      name === "rent" ? "Gross Rent" : "NOI"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Legend,
                  {
                    formatter: (value) => value === "rent" ? "Gross Rent" : "NOI",
                    wrapperStyle: {
                      fontSize: 11,
                      fontFamily: "var(--font-display)",
                      color: COLORS.tick
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Area,
                  {
                    type: "monotone",
                    dataKey: "rent",
                    stroke: CHART_HEX.gold,
                    strokeWidth: 2,
                    fill: "url(#gradRent)",
                    dot: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Area,
                  {
                    type: "monotone",
                    dataKey: "noi",
                    stroke: CHART_HEX.green,
                    strokeWidth: 2,
                    fill: "url(#gradNOI)",
                    dot: false
                  }
                )
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4",
              style: { color: COLORS.goldDim },
              children: "Operating Expense Breakdown"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: 180, height: 180, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Pie,
                {
                  data: EXPENSE_PIE,
                  cx: "50%",
                  cy: "50%",
                  innerRadius: 50,
                  outerRadius: 80,
                  paddingAngle: 2,
                  dataKey: "value",
                  children: EXPENSE_PIE.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Cell,
                    {
                      fill: PIE_COLORS[idx % PIE_COLORS.length]
                    },
                    entry.name
                  ))
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Tooltip,
                {
                  contentStyle: TOOLTIP_STYLE,
                  formatter: (v) => [`$${v}`, ""]
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1 min-w-0 flex-1", children: OPERATING_COSTS.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-2.5 h-2.5 rounded-sm shrink-0",
                  style: {
                    background: PIE_COLORS[idx % PIE_COLORS.length]
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-display text-muted-foreground truncate flex-1", children: c.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-mono tabular-nums text-foreground shrink-0", children: [
                "$",
                c.monthly
              ] })
            ] }, c.label)) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.maintenance_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Maintenance Log" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "table",
        {
          className: "w-full text-sm",
          "data-ocid": "iceland.maintenance_table",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "tr",
              {
                className: "border-b",
                style: { borderColor: COLORS.goldBorder },
                children: [
                  "Date",
                  "Unit / Area",
                  "Issue Description",
                  "Cost",
                  "Status"
                ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "py-3 px-4 text-left text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground",
                    children: h
                  },
                  h
                ))
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: MAINTENANCE_LOG.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/10 hover:bg-muted/20 transition-colors last:border-0",
                "data-ocid": `iceland.maintenance.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-sm text-muted-foreground whitespace-nowrap", children: row.date }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-sm font-display font-semibold text-foreground", children: row.unit }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-sm text-foreground", children: row.issue }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4 text-sm font-mono tabular-nums text-muted-foreground whitespace-nowrap", children: row.cost }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SBadge, { status: row.status }) })
                ]
              },
              `${row.date}-${row.unit}`
            )) })
          ]
        }
      ) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.lease_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Lease Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6", children: [
        {
          label: "Active Leases",
          value: "3",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
          color: COLORS.positive
        },
        {
          label: "Expiring (90 days)",
          value: "1",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4" }),
          color: COLORS.warning
        },
        {
          label: "Overdue Payments",
          value: "0",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4" }),
          color: COLORS.positive
        },
        {
          label: "Avg. Lease Duration",
          value: "18 mo",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4" }),
          color: COLORS.neutral
        }
      ].map(({ label, value, icon, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-lg p-4 flex flex-col gap-2",
          "data-ocid": "iceland.lease_kpi",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] text-muted-foreground", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color }, "aria-hidden": "true", children: icon })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-2xl font-display font-black tabular-nums leading-none",
                style: { color },
                children: value
              }
            )
          ]
        },
        label
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-5 py-3 border-b",
            style: { borderColor: COLORS.goldBorder },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[10px] font-display font-bold uppercase tracking-[0.12em]",
                style: { color: COLORS.goldDim },
                children: "Active Lease Register"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/10", children: UNITS.filter((u) => u.occupancy === "Occupied").map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 hover:bg-muted/20 transition-colors",
            "data-ocid": `iceland.lease.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-7 h-7 rounded flex items-center justify-center text-[11px] font-display font-bold shrink-0",
                    style: {
                      background: COLORS.goldSubtle,
                      color: COLORS.gold
                    },
                    children: u.unit.slice(-3)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: u.tenant }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
                    u.unit,
                    " · ",
                    u.size
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 sm:gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Rent" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-mono font-semibold tabular-nums text-foreground", children: u.rent })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Lease End" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: u.leaseEnd })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SBadge, { status: u.payment })
              ] })
            ]
          },
          u.id
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "iceland.summary_section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Financial Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4",
              style: { color: COLORS.goldDim },
              children: "Year-to-Date (YTD)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "YTD Gross Income", value: "$43,200" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "YTD Operating Expenses", value: "$14,850" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: "YTD NOI",
              value: "$28,350",
              valueColor: COLORS.positive
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "YTD Maintenance Costs", value: "$1,500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "YTD Loan Payments", value: "$21,600" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-[10px] font-display font-bold uppercase tracking-[0.12em] mb-4",
              style: { color: COLORS.goldDim },
              children: "Full Year Projection"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Projected Gross Revenue", value: "$57,600" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Projected Operating Expenses", value: "$19,800" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: "Projected NOI",
              value: "$37,800",
              valueColor: COLORS.positive
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: "Net Yield (projected)",
              value: "3.8%",
              valueColor: COLORS.gold
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              label: "Cash-on-Cash Return",
              value: "4.2%",
              valueColor: COLORS.gold
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg p-5 flex flex-col sm:flex-row sm:items-center gap-6",
        style: {
          background: COLORS.goldSubtle,
          border: `1px solid ${COLORS.goldBorder}`
        },
        "data-ocid": "iceland.role_callout",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[10px] font-display font-bold uppercase tracking-[0.18em] mb-1",
                style: { color: COLORS.goldDim },
                children: "Portfolio Classification"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-display font-black text-lg uppercase tracking-[0.1em]",
                style: { color: COLORS.gold },
                children: "Stability Asset"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 font-body max-w-lg", children: "Long-term capital preservation and equity-building property. ISK / EUR income stream with a stable tenant base, low leverage, and strong DSCR. Positioned as the anchor stability asset in Victorium Capital's international portfolio." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-8 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-3xl font-display font-black tabular-nums",
                  style: { color: COLORS.positive },
                  children: "92%"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground", children: "Occupancy" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-3xl font-display font-black tabular-nums",
                  style: { color: COLORS.gold },
                  children: "3.8%"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground", children: "Net Yield" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-3xl font-display font-black tabular-nums",
                  style: { color: COLORS.positive },
                  children: "1.8×"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-[0.1em] text-muted-foreground", children: "DSCR" })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function BarChart3Icon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Bar chart" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "18", y1: "20", x2: "18", y2: "10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "20", x2: "12", y2: "4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "6", y1: "20", x2: "6", y2: "14" })
      ]
    }
  );
}
function PercentIcon() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: "16",
      height: "16",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Percent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "19", y1: "5", x2: "5", y2: "19" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6.5", cy: "6.5", r: "2.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "17.5", cy: "17.5", r: "2.5" })
      ]
    }
  );
}
export {
  IcelandPage
};
