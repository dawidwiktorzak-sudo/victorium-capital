import { c as createLucideIcon, u as useLocale, a as useInvestorModeStore, b as useMetrics, d as usePortfolioMetrics, e as useMonthlyRevenueTrend, f as useOccupancyTrend, g as useRevenueByProperty, j as jsxRuntimeExports, T as TrendingUp, W as Wallet, D as DollarSign, B as Building2, G as Globe, C as COLORS, h as ChartColumn, i as TOOLTIP_STYLE, S as Skeleton, L as Link, Z as Zap } from "./index-D0QawFnN.js";
import { K as KpiCard, T as TrendingDown } from "./KpiCard-Bv6Z5S8m.js";
import { K as KpiGrid } from "./KpiGrid-CZwpwu6W.js";
import { P as PageHeader } from "./PageHeader-BSCzIq74.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { T as TriangleAlert } from "./triangle-alert-BiVfZyPu.js";
import { C as Calendar } from "./calendar-BN4-z8LL.js";
import { R as ResponsiveContainer, T as Tooltip, B as Bar, C as Cell } from "./generateCategoricalChart-DVM6_zNO.js";
import { B as BarChart } from "./BarChart-C5u22Dwo.js";
import { C as CartesianGrid } from "./CartesianGrid-DvAbJtRK.js";
import { X as XAxis, Y as YAxis } from "./YAxis-q5CndTrT.js";
import { A as AreaChart, a as Area } from "./AreaChart-BfdbhJBX.js";
import { A as ArrowRight } from "./arrow-right-ByYXteDG.js";
import { P as PieChart, a as Pie } from "./PieChart-Cee0nlB6.js";
import { S as Shield } from "./shield-CA1Cljp_.js";
import "./arrow-left-B6rZtesE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "M9 9h.01", key: "1q5me6" }],
  ["path", { d: "M15 15h.01", key: "lqbp3k" }]
];
const CirclePercent = createLucideIcon("circle-percent", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "8", cy: "8", r: "6", key: "3yglwk" }],
  ["path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18", key: "t5s6rm" }],
  ["path", { d: "M7 6h1v4", key: "1obek4" }],
  ["path", { d: "m16.71 13.88.7.71-2.82 2.82", key: "1rbuyh" }]
];
const Coins = createLucideIcon("coins", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10 18v-7", key: "wt116b" }],
  [
    "path",
    {
      d: "M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",
      key: "1m329m"
    }
  ],
  ["path", { d: "M14 18v-7", key: "vav6t3" }],
  ["path", { d: "M18 18v-7", key: "aexdmj" }],
  ["path", { d: "M3 22h18", key: "8prr45" }],
  ["path", { d: "M6 18v-7", key: "1ivflk" }]
];
const Landmark = createLucideIcon("landmark", __iconNode);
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
    description: "Stabilized rental apartments, full occupancy"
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
    description: "Playa Bonita preconstruction units"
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
    description: "Multi-unit STR conversion, Calheta area"
  }
];
const COUNTRY_DONUT_DATA = [
  { name: "Iceland", value: 59, color: COLORS.chartGold },
  { name: "Panama", value: 24, color: COLORS.chartBlue },
  { name: "Madeira", value: 17, color: COLORS.chartGreen }
];
const CURRENCY_DONUT_DATA = [
  { name: "ISK", value: 59, color: COLORS.chartGold, amount: "$1,200,000" },
  { name: "USD", value: 24, color: COLORS.chartBlue, amount: "$485,000" },
  { name: "EUR", value: 17, color: COLORS.chartGreen, amount: "$320,000" }
];
const ASSET_ROLES = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5" }),
    title: "Stability Assets",
    subtitle: "Iceland",
    value: "$1,200,000",
    pct: "59%",
    desc: "Long-term capital preservation, stable ISK income",
    color: COLORS.chartGold,
    colorSubtle: COLORS.goldSubtle,
    borderColor: COLORS.goldBorder,
    ocid: "asset-role.stability"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5" }),
    title: "Growth Assets",
    subtitle: "Panama",
    value: "$485,000",
    pct: "24%",
    desc: "USD hedge, capital appreciation, preconstruction upside",
    color: COLORS.chartBlue,
    colorSubtle: COLORS.neutralSubtle,
    borderColor: "oklch(0.55 0.15 250 / 0.25)",
    ocid: "asset-role.growth"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5" }),
    title: "Lifestyle Assets",
    subtitle: "Madeira",
    value: "$320,000",
    pct: "17%",
    desc: "STR cashflow, lifestyle use, EUR refinance potential",
    color: COLORS.chartGreen,
    colorSubtle: COLORS.positiveSubtle,
    borderColor: "oklch(0.62 0.18 145 / 0.25)",
    ocid: "asset-role.lifestyle"
  }
];
function RevenueTooltip({
  active,
  payload,
  label,
  formatCurrency,
  grossLabel,
  netLabel
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TOOLTIP_STYLE, className: "px-3 py-2.5 min-w-[150px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-[11px] font-display mb-2",
        style: { color: COLORS.tick },
        children: label
      }
    ),
    payload.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-4 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-[11px] font-display",
          style: { color: p.color ?? COLORS.gold },
          children: p.name === "revenue" ? grossLabel : netLabel
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-[11px] font-mono font-semibold tabular-nums",
          style: { color: p.color ?? COLORS.gold },
          children: formatCurrency(Math.round(p.value))
        }
      )
    ] }, p.name))
  ] });
}
function OccupancyTooltip({
  active,
  payload,
  label
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TOOLTIP_STYLE, className: "px-3 py-2 min-w-[110px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-[11px] font-display mb-1",
        style: { color: COLORS.tick },
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: "text-sm font-mono font-semibold tabular-nums",
        style: { color: COLORS.gold },
        children: [
          payload[0].value.toFixed(1),
          "%"
        ]
      }
    )
  ] });
}
function PieTooltip({
  active,
  payload
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  const item = payload[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TOOLTIP_STYLE, className: "px-3 py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-[11px] font-display font-semibold mb-1",
        style: { color: item.payload.color },
        children: item.name
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "p",
      {
        className: "text-sm font-mono font-bold tabular-nums",
        style: { color: item.payload.color },
        children: [
          item.value,
          "%"
        ]
      }
    ),
    item.payload.amount && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground mt-0.5", children: item.payload.amount })
  ] });
}
function KpiSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl bg-muted/30 animate-pulse" });
}
function ChartSkeleton({ height = 220 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Skeleton,
    {
      className: "rounded-lg bg-muted/30 animate-pulse w-full",
      style: { height }
    }
  );
}
const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f"];
function SectionSkeleton({ rows = 4 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: SKELETON_KEYS.slice(0, rows).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Skeleton,
    {
      className: "h-12 rounded-lg bg-muted/30 animate-pulse"
    },
    `sk-${k}`
  )) });
}
function CurrencyAllocation({
  usd,
  eur,
  isk
}) {
  const total = usd + eur + isk;
  if (total === 0)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-display", children: "—" });
  const pctUSD = Math.round(usd / total * 100);
  const pctEUR = Math.round(eur / total * 100);
  const pctISK = 100 - pctUSD - pctEUR;
  const pills = [
    { label: "USD", pct: pctUSD, color: COLORS.chartGold },
    { label: "EUR", pct: pctEUR, color: COLORS.chartGreen },
    { label: "ISK", pct: pctISK, color: COLORS.chartBlue }
  ];
  const maxPct = Math.max(pctUSD, pctEUR, pctISK);
  const fxLabel = maxPct >= 80 ? "Low Exposure" : maxPct >= 55 ? "Moderate Exposure" : "High Exposure";
  const fxColor = maxPct >= 80 ? COLORS.positive : maxPct >= 55 ? COLORS.warning : COLORS.negative;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 w-full mt-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 h-1.5 w-full rounded-full overflow-hidden", children: pills.map(
      (p) => p.pct > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          style: { width: `${p.pct}%`, background: p.color },
          className: "transition-smooth"
        },
        p.label
      ) : null
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 flex-wrap", children: pills.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "flex items-center gap-1.5 text-[10px] font-display font-semibold",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-1.5 h-1.5 rounded-full",
              style: { background: p.color }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: p.color }, children: p.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            p.pct,
            "%"
          ] })
        ]
      },
      p.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-1.5 mt-0.5 pt-1.5 border-t",
        style: { borderColor: COLORS.goldBorder },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-display uppercase tracking-widest text-muted-foreground", children: "FX Sensitivity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-[10px] font-display font-semibold",
              style: { color: fxColor },
              children: fxLabel
            }
          )
        ]
      }
    )
  ] });
}
function GlassCard({
  children,
  className = "",
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `glass-card p-5 ${className}`, "data-ocid": ocid, children });
}
function LegendItem({ color, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-[10px] font-display font-semibold", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-sm", style: { background: color } }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: COLORS.tick }, children: label })
  ] });
}
function DistributionSummaryCard({ label, value, sub, ocid }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card p-4 flex flex-col gap-1.5 border-l-2 transition-smooth",
      style: { borderLeftColor: COLORS.gold },
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-mono font-bold tabular-nums text-gold leading-tight", children: value }),
        sub && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-display text-muted-foreground", children: sub })
      ]
    }
  );
}
function CountryCard({
  module,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: module.path,
      className: "glass-card p-5 flex flex-col gap-4 transition-smooth hover:border-opacity-60 group cursor-pointer",
      style: { borderColor: `${module.accentColor}33` },
      "data-ocid": `country-module.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-display font-bold uppercase tracking-wider",
              style: {
                background: module.classColorSubtle,
                color: module.classColor,
                border: `1px solid ${module.classBorder}`
              },
              children: module.classification
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-display font-semibold",
              style: { background: module.statusBg, color: module.statusColor },
              children: module.status
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl leading-none", children: module.flag }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-display font-bold text-foreground leading-tight", children: module.fullName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: module.description })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1", children: "Portfolio Value" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-lg font-mono font-bold tabular-nums",
                style: { color: module.accentColor },
                children: module.portfolioValue
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1", children: "Equity" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-mono font-bold tabular-nums text-foreground", children: module.equity })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1", children: "Currency" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: module.currency })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-1", children: "Asset Role" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground leading-tight", children: module.classification })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1.5 pt-3 mt-auto border-t transition-smooth group-hover:gap-2.5",
            style: { borderColor: `${module.accentColor}22` },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[11px] font-display font-semibold",
                  style: { color: module.accentColor },
                  children: "View Details"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArrowRight,
                {
                  className: "w-3.5 h-3.5 transition-smooth",
                  style: { color: module.accentColor }
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function DonutChart({
  data,
  centerLabel,
  centerSub
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative flex items-center justify-center",
      style: { height: 200 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Pie,
            {
              data,
              cx: "50%",
              cy: "50%",
              innerRadius: 60,
              outerRadius: 80,
              paddingAngle: 3,
              dataKey: "value",
              strokeWidth: 0,
              children: data.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: entry.color }, entry.name))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { content: /* @__PURE__ */ jsxRuntimeExports.jsx(PieTooltip, {}) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center pointer-events-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono font-bold text-foreground tabular-nums", children: centerLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display text-muted-foreground mt-0.5", children: centerSub })
        ] })
      ]
    }
  );
}
function DashboardPage() {
  const { t, formatCurrency } = useLocale();
  const { isInvestorModePreview } = useInvestorModeStore();
  const { data: metrics } = useMetrics();
  const { data: portfolio, isLoading: portfolioLoading } = usePortfolioMetrics();
  const { data: trend = [], isLoading: trendLoading } = useMonthlyRevenueTrend();
  const { data: occupancyTrend = [], isLoading: occupancyLoading } = useOccupancyTrend();
  const { data: revenueByProp = [], isLoading: revLoading } = useRevenueByProperty();
  const months = t.months;
  const chartData = [...trend].sort(
    (a, b) => Number(a.year) * 12 + Number(a.month) - (Number(b.year) * 12 + Number(b.month))
  ).slice(-12).map((tr) => ({
    name: months[Number(tr.month) - 1] ?? String(tr.month),
    revenue: Number(tr.revenue),
    netIncome: Math.round(Number(tr.revenue) * 0.7)
  }));
  const occupancyData = [...occupancyTrend].sort((a, b) => a.year * 12 + a.month - (b.year * 12 + b.month)).slice(-12).map((tr) => ({
    name: months[tr.month - 1] ?? String(tr.month),
    rate: tr.occupancyRate <= 1 ? Number.parseFloat((tr.occupancyRate * 100).toFixed(1)) : Number.parseFloat(tr.occupancyRate.toFixed(1))
  }));
  const currAlloc = (portfolio == null ? void 0 : portfolio.currencyAllocation) ?? { usd: 0, eur: 0, isk: 0 };
  const cashFlowPositive = ((portfolio == null ? void 0 : portfolio.monthlyNetCashFlow) ?? 0) >= 0;
  const portfolioLtv = 43;
  const weightedYield = 7.8;
  const ytdDistributionsMock = "$92,000";
  const nextDistributionMock = "June 2026";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t.dashboard.executiveSummary,
        subtitle: t.dashboard.investmentOS
      }
    ),
    isInvestorModePreview && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 px-5 py-3 rounded-lg border text-sm font-display font-semibold",
        style: {
          background: "oklch(0.65 0.15 85 / 0.08)",
          borderColor: "oklch(0.65 0.15 85 / 0.3)",
          color: "oklch(0.75 0.14 85)"
        },
        "data-ocid": "dashboard.investor-mode-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" }),
          "Investor View — showing portfolio summary as investors see it"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.primary-kpis.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: t.dashboard.kpi.portfolioOverview }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KpiGrid, { cols: 5, children: portfolioLoading ? ["k1", "k2", "k3", "k4", "k5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(KpiSkeleton, {}, k)) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.totalPortfolioValue,
            value: formatCurrency((portfolio == null ? void 0 : portfolio.totalPortfolioValue) ?? 0),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Landmark, { className: "w-4 h-4" }),
            accent: true,
            trend: "up",
            trendLabel: t.dashboard.kpi.marketValuation,
            "data-ocid": "kpi.portfolio-value"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.netAssetValue,
            value: formatCurrency((portfolio == null ? void 0 : portfolio.netAssetValue) ?? 0),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "w-4 h-4" }),
            accent: true,
            trend: "up",
            trendLabel: t.dashboard.kpi.nav,
            "data-ocid": "kpi.nav"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.totalEquity,
            value: formatCurrency((portfolio == null ? void 0 : portfolio.totalEquity) ?? 0),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
            trend: "up",
            trendLabel: t.dashboard.kpi.portfolioEquity,
            "data-ocid": "kpi.equity"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.totalDebt,
            value: formatCurrency((portfolio == null ? void 0 : portfolio.totalDebt) ?? 0),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-4 h-4" }),
            trend: "down",
            trendLabel: t.dashboard.kpi.outstandingDebt,
            "data-ocid": "kpi.debt"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.monthlyNetCashFlow,
            value: formatCurrency((portfolio == null ? void 0 : portfolio.monthlyNetCashFlow) ?? 0),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4" }),
            trend: cashFlowPositive ? "up" : "down",
            trendLabel: t.dashboard.kpi.thisMonth,
            "data-ocid": "kpi.cash-flow"
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.secondary-kpis.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Portfolio Performance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KpiGrid, { cols: 5, children: portfolioLoading ? ["s1", "s2", "s3", "s4", "s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(KpiSkeleton, {}, k)) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.ytdNetIncome,
            value: formatCurrency((portfolio == null ? void 0 : portfolio.ytdNetIncome) ?? 0),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4" }),
            trend: "up",
            trendLabel: t.dashboard.kpi.yearToDate,
            "data-ocid": "kpi.ytd-income"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.occupancyRate,
            value: `${(((metrics == null ? void 0 : metrics.occupancyRate) ?? 0) * 100).toFixed(1)}%`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4" }),
            trend: "neutral",
            trendLabel: t.dashboard.kpi.portfolioOccupancy,
            "data-ocid": "kpi.occupancy"
          }
        ),
        !isInvestorModePreview && /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.outstandingReceivables,
            value: formatCurrency((metrics == null ? void 0 : metrics.outstandingReceivables) ?? 0n),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4" }),
            trend: ((metrics == null ? void 0 : metrics.outstandingReceivables) ?? 0n) > 0n ? "down" : "neutral",
            trendLabel: t.dashboard.kpi.pendingCollections,
            "data-ocid": "kpi.receivables"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: t.dashboard.kpi.avgPortfolioYield,
            value: `${((portfolio == null ? void 0 : portfolio.averagePortfolioYield) ?? 0).toFixed(2)}%`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePercent, { className: "w-4 h-4" }),
            trend: "up",
            trendLabel: t.dashboard.kpi.annualisedYield,
            "data-ocid": "kpi.yield"
          }
        ),
        !isInvestorModePreview && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card stats-strip group",
            "data-ocid": "kpi.currency-allocation",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stats-strip-label", children: t.dashboard.kpi.currencyAllocation }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 group-hover:text-muted-foreground/60 transition-colors-fast", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CurrencyAllocation,
                {
                  usd: currAlloc.usd,
                  eur: currAlloc.eur,
                  isk: currAlloc.isk
                }
              )
            ]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.institutional-kpis.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Executive Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(KpiGrid, { cols: 4, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Portfolio Loan-to-Value",
            value: `${portfolioLtv}%`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePercent, { className: "w-4 h-4" }),
            trend: "neutral",
            trendLabel: "Portfolio LTV",
            "data-ocid": "kpi.portfolio-ltv"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Weighted Portfolio Yield",
            value: `${weightedYield}%`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
            trend: "up",
            trendLabel: "Weighted Portfolio Yield",
            "data-ocid": "kpi.weighted-yield"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "YTD Distributions",
            value: ytdDistributionsMock,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4" }),
            trend: "up",
            trendLabel: "Year-to-Date",
            "data-ocid": "kpi.ytd-distributions"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          KpiCard,
          {
            label: "Next Expected Distribution",
            value: nextDistributionMock,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
            trend: "neutral",
            trendLabel: "Next Distribution",
            "data-ocid": "kpi.next-distribution"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.country-portfolio.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Country Portfolio Overview",
          subtitle: "Three-country investment architecture — click a module to drill down"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-xl mb-5 border",
          style: {
            background: COLORS.goldSubtle,
            borderColor: COLORS.goldBorder
          },
          "data-ocid": "country-portfolio.banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-5 h-5 text-gold shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground", children: "Total Portfolio — 3 Countries" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-mono font-bold text-gold tabular-nums mt-0.5", children: "$2,005,000" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground", children: "Total Equity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-mono font-bold text-foreground tabular-nums", children: "$1,160,000" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground", children: "Countries" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-mono font-bold text-foreground tabular-nums", children: "3" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground", children: "Currencies" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-display font-bold text-foreground", children: "ISK · USD · EUR" })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
          "data-ocid": "country-portfolio.cards",
          children: COUNTRY_MODULES.map((module, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(CountryCard, { module, index: i }, module.name))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.portfolio-exposure.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Portfolio Exposure",
          subtitle: "Country and currency allocation by value"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { ocid: "country-allocation-chart", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-foreground", children: "Country Allocation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: "Portfolio exposure by geography" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-4 h-4" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-full sm:w-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              DonutChart,
              {
                data: COUNTRY_DONUT_DATA,
                centerLabel: "$2.0M",
                centerSub: "Total"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 w-full", children: COUNTRY_DONUT_DATA.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "w-2.5 h-2.5 rounded-sm flex-shrink-0",
                        style: { background: d.color }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display text-foreground", children: d.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-1.5 rounded-full bg-muted/30 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-full rounded-full",
                        style: { width: `${d.value}%`, background: d.color }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-sm font-mono font-bold tabular-nums w-8 text-right",
                        style: { color: d.color },
                        children: [
                          d.value,
                          "%"
                        ]
                      }
                    )
                  ] })
                ]
              },
              d.name
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { ocid: "currency-allocation-chart", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-foreground", children: "Currency Allocation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: "Multi-currency exposure — ISK · USD · EUR" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-full sm:w-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              DonutChart,
              {
                data: CURRENCY_DONUT_DATA,
                centerLabel: "3 FX",
                centerSub: "Currencies"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 w-full", children: CURRENCY_DONUT_DATA.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "w-2.5 h-2.5 rounded-sm flex-shrink-0",
                        style: { background: d.color }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display text-foreground", children: d.name })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground hidden sm:block", children: d.amount }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-1.5 rounded-full bg-muted/30 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-full rounded-full",
                        style: { width: `${d.value}%`, background: d.color }
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-sm font-mono font-bold tabular-nums w-8 text-right",
                        style: { color: d.color },
                        children: [
                          d.value,
                          "%"
                        ]
                      }
                    )
                  ] })
                ]
              },
              d.name
            )) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.asset-roles.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: "Asset Role Classification",
          subtitle: "Portfolio strategy by asset type"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: ASSET_ROLES.map((role) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass-card p-5 flex flex-col gap-3 transition-smooth",
          style: { borderColor: role.borderColor },
          "data-ocid": role.ocid,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0",
                  style: { background: role.colorSubtle, color: role.color },
                  children: role.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-bold text-foreground", children: role.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground", children: role.subtitle })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xl font-mono font-bold tabular-nums",
                  style: { color: role.color },
                  children: role.value
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground mt-0.5", children: [
                role.pct,
                " of portfolio"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display text-muted-foreground leading-relaxed", children: role.desc })
          ]
        },
        role.title
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.charts.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: t.dashboard.charts.performanceTrends }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { ocid: "revenue-trend-chart", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-foreground", children: t.dashboard.charts.revenueVsNetIncome }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: t.dashboard.charts.twelveMonthTrend })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-4 h-4" }) })
          ] }),
          trendLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChartSkeleton, { height: 220 }) : chartData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-[220px] gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-10 h-10 text-muted-foreground/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: t.dashboard.charts.noRevenueData })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LegendItem, { color: COLORS.chartBlue, label: "Gross Income" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                LegendItem,
                {
                  color: COLORS.chartGreen,
                  label: "Net Operating Income (NOI)"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 210, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              BarChart,
              {
                data: chartData,
                margin: { top: 4, right: 4, bottom: 0, left: 0 },
                barGap: 2,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CartesianGrid,
                    {
                      strokeDasharray: "3 3",
                      stroke: COLORS.borderGrid,
                      vertical: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "name",
                      tick: {
                        fontSize: 10,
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
                      tick: {
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)"
                      },
                      axisLine: false,
                      tickLine: false,
                      tickFormatter: (v) => v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : String(v),
                      width: 52
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      content: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        RevenueTooltip,
                        {
                          formatCurrency: (v) => formatCurrency(
                            typeof v === "number" ? BigInt(v) : v
                          ),
                          grossLabel: "Gross Income",
                          netLabel: "Net Operating Income (NOI)"
                        }
                      ),
                      cursor: { fill: "oklch(0.675 0.115 62 / 0.05)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Bar,
                    {
                      dataKey: "revenue",
                      radius: [3, 3, 0, 0],
                      maxBarSize: 16,
                      children: chartData.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Cell,
                        {
                          fill: i === chartData.length - 1 ? COLORS.chartGold : COLORS.chartBlue
                        },
                        entry.name
                      ))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Bar,
                    {
                      dataKey: "netIncome",
                      radius: [3, 3, 0, 0],
                      maxBarSize: 16,
                      fill: COLORS.chartGreen
                    }
                  )
                ]
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { ocid: "occupancy-trend-chart", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold uppercase tracking-widest text-foreground", children: t.dashboard.charts.occupancyTrend }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: t.dashboard.charts.twelveMonthRolling })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }) })
          ] }),
          occupancyLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChartSkeleton, { height: 220 }) : occupancyData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-[220px] gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-10 h-10 text-muted-foreground/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: t.dashboard.noOccupancyData })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            AreaChart,
            {
              data: occupancyData,
              margin: { top: 4, right: 4, bottom: 0, left: 0 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "linearGradient",
                  {
                    id: "occupancyGrad",
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "stop",
                        {
                          offset: "5%",
                          stopColor: COLORS.chartGold,
                          stopOpacity: 0.22
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "stop",
                        {
                          offset: "95%",
                          stopColor: COLORS.chartGold,
                          stopOpacity: 0
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CartesianGrid,
                  {
                    strokeDasharray: "3 3",
                    stroke: COLORS.borderGrid,
                    vertical: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  XAxis,
                  {
                    dataKey: "name",
                    tick: {
                      fontSize: 10,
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
                    domain: [0, 100],
                    ticks: [0, 25, 50, 75, 100],
                    tick: {
                      fontSize: 10,
                      fill: COLORS.tick,
                      fontFamily: "var(--font-display)"
                    },
                    axisLine: false,
                    tickLine: false,
                    tickFormatter: (v) => `${v}%`,
                    width: 42
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Tooltip,
                  {
                    content: /* @__PURE__ */ jsxRuntimeExports.jsx(OccupancyTooltip, {}),
                    cursor: {
                      stroke: COLORS.chartGold,
                      strokeWidth: 1,
                      strokeDasharray: "3 3"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Area,
                  {
                    type: "monotone",
                    dataKey: "rate",
                    stroke: COLORS.chartGold,
                    strokeWidth: 2,
                    fill: "url(#occupancyGrad)",
                    dot: false,
                    activeDot: {
                      r: 4,
                      fill: COLORS.chartGold,
                      strokeWidth: 0
                    }
                  }
                )
              ]
            }
          ) }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.distribution-summary.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Distribution Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(KpiGrid, { cols: 4, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DistributionSummaryCard,
          {
            label: "Last Distribution",
            value: "$24,500",
            sub: "Mar 2025",
            ocid: "dist-summary.last"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DistributionSummaryCard,
          {
            label: "Next Distribution",
            value: "Jun 2026",
            sub: "Projected date",
            ocid: "dist-summary.next"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DistributionSummaryCard,
          {
            label: "YTD Distributions",
            value: "$92,000",
            sub: "Year to date",
            ocid: "dist-summary.ytd"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DistributionSummaryCard,
          {
            label: "Pending Distributions",
            value: "$18,200",
            sub: "Awaiting approval",
            ocid: "dist-summary.pending"
          }
        )
      ] })
    ] }),
    !isInvestorModePreview && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "revenue-by-property", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: t.dashboard.charts.incomeByAsset,
          subtitle: t.dashboard.charts.yearToDateRevenue
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { children: revLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SectionSkeleton, { rows: 4 }) : revenueByProp.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-12 gap-3",
          "data-ocid": "revenue-by-property.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-10 h-10 text-muted-foreground/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: t.dashboard.charts.noRevenueData })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResponsiveContainer,
          {
            width: "100%",
            height: Math.max(180, revenueByProp.length * 40),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              BarChart,
              {
                layout: "vertical",
                data: [...revenueByProp].sort((a, b) => Number(b.revenue) - Number(a.revenue)).map((r) => ({
                  name: r.propertyName,
                  revenue: Number(r.revenue)
                })),
                margin: { top: 0, right: 12, bottom: 0, left: 8 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CartesianGrid,
                    {
                      strokeDasharray: "3 3",
                      stroke: COLORS.borderGrid,
                      horizontal: false
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      type: "number",
                      tick: {
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)"
                      },
                      axisLine: false,
                      tickLine: false,
                      tickFormatter: (v) => v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : String(v)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    YAxis,
                    {
                      dataKey: "name",
                      type: "category",
                      tick: {
                        fontSize: 10,
                        fill: COLORS.tick,
                        fontFamily: "var(--font-display)"
                      },
                      axisLine: false,
                      tickLine: false,
                      width: 110
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      cursor: { fill: "oklch(0.675 0.115 62 / 0.04)" },
                      formatter: (v) => [
                        formatCurrency(BigInt(Math.round(v))),
                        "Gross Income"
                      ],
                      contentStyle: TOOLTIP_STYLE
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Bar,
                    {
                      dataKey: "revenue",
                      radius: [0, 4, 4, 0],
                      maxBarSize: 20,
                      fill: COLORS.chartGold
                    }
                  )
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-4 overflow-y-auto max-h-[280px] pr-1",
            "data-ocid": "revenue-property-list",
            children: [...revenueByProp].sort((a, b) => Number(b.revenue) - Number(a.revenue)).map((r, idx) => {
              const maxRev = Math.max(
                ...revenueByProp.map((x) => Number(x.revenue))
              );
              const pct = maxRev > 0 ? Number(r.revenue) / maxRev * 100 : 0;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": `revenue-property.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display text-foreground truncate max-w-[180px]", children: r.propertyName }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-gold tabular-nums shrink-0 ml-3", children: formatCurrency(r.revenue) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "progress-gold-fill",
                        style: { width: `${pct}%` }
                      }
                    ) })
                  ]
                },
                r.propertyId.toString()
              );
            })
          }
        )
      ] }) })
    ] })
  ] });
}
export {
  DashboardPage
};
