import { ay as usePerformanceMetrics, az as useInvestorCapital, u as useLocale, j as jsxRuntimeExports, C as COLORS, S as Skeleton, r as reactExports, i as TOOLTIP_STYLE, aA as CHART_COLORS } from "./index-D0QawFnN.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { R as ResponsiveContainer, C as Cell, T as Tooltip } from "./generateCategoricalChart-DVM6_zNO.js";
import { P as PieChart, a as Pie } from "./PieChart-Cee0nlB6.js";
function fmt(n, suffix = "%", decimals = 2) {
  if (n === void 0 || n === null) return "—";
  return `${n.toFixed(decimals)}${suffix}`;
}
function ltv2Color(v) {
  if (v < 50) return COLORS.positive;
  if (v <= 70) return COLORS.warning;
  return COLORS.negative;
}
function dscr2Color(v) {
  if (v >= 1.25) return COLORS.positive;
  if (v >= 1) return COLORS.warning;
  return COLORS.negative;
}
function MetricCard({
  label,
  value,
  tooltip,
  accentColor,
  loading,
  sub,
  highlight
}) {
  const [hovered, setHovered] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative rounded-xl p-5 transition-smooth glass-card${highlight ? " border-primary/30" : ""}`,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      children: [
        tooltip && hovered && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute -top-9 left-1/2 -translate-x-1/2 z-10 rounded-md px-3 py-1.5 text-xs font-display whitespace-nowrap pointer-events-none",
            style: TOOLTIP_STYLE,
            children: tooltip
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground", children: label }),
        loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-28 bg-muted/30 rounded mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "kpi-number text-2xl leading-none",
            style: accentColor ? { color: accentColor } : void 0,
            children: value
          }
        ),
        !loading && sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] mt-2 font-display text-muted-foreground", children: sub })
      ]
    }
  );
}
function LtvCard({
  value,
  loading,
  labels
}) {
  const v = value ?? 0;
  const color = ltv2Color(v);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-5 transition-smooth glass-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground", children: "LTV Ratio" }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24 bg-muted/30 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "kpi-number text-2xl leading-none mb-3",
          style: { color },
          children: fmt(value)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "progress-gold-fill",
          style: { width: `${Math.min(100, v)}%`, background: color }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] mt-2 font-display text-muted-foreground", children: v < 50 ? labels.conservative : v <= 70 ? labels.moderate : labels.high })
    ] })
  ] });
}
function DscrCard({
  value,
  loading,
  labels
}) {
  const v = value ?? 0;
  const color = dscr2Color(v);
  const badgeLabel = v >= 1.25 ? labels.healthy : v >= 1 ? labels.adequate : labels.below;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-5 transition-smooth glass-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground", children: "DSCR" }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-20 bg-muted/30 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "kpi-number text-2xl leading-none mb-2",
          style: { color },
          children: v ? v.toFixed(2) : "—"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "inline-block text-[10px] font-display font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide",
          style: {
            background: `${color}1a`,
            color,
            border: `1px solid ${color}44`
          },
          children: badgeLabel
        }
      )
    ] })
  ] });
}
function DonutTooltip({
  active,
  payload,
  formatCurrency
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: TOOLTIP_STYLE, className: "px-3 py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-display text-muted-foreground", children: payload[0].name }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kpi-number text-sm text-gold", children: formatCurrency(payload[0].value) })
  ] });
}
function CapitalDonut({
  invested,
  returned,
  equity,
  loading,
  labels,
  formatCurrency,
  title
}) {
  const data = [
    { name: labels.invested, value: invested },
    { name: labels.returned, value: returned },
    { name: labels.equity, value: equity }
  ].filter((d) => d.value > 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-5 h-full glass-card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest mb-4 text-muted-foreground", children: title }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-44", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-32 h-32 rounded-full bg-muted/30" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-44", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Pie,
          {
            data,
            cx: "50%",
            cy: "50%",
            innerRadius: 52,
            outerRadius: 76,
            paddingAngle: 3,
            dataKey: "value",
            strokeWidth: 0,
            children: data.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Cell,
              {
                fill: CHART_COLORS[i % CHART_COLORS.length]
              },
              entry.name
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tooltip,
          {
            content: /* @__PURE__ */ jsxRuntimeExports.jsx(DonutTooltip, { formatCurrency })
          }
        )
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-2.5", children: data.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between text-xs",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 font-display text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-2 h-2 rounded-full shrink-0",
                  style: { background: CHART_COLORS[i] }
                }
              ),
              d.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "kpi-number text-xs tabular-nums",
                style: { color: CHART_COLORS[i] },
                children: formatCurrency(d.value)
              }
            )
          ]
        },
        d.name
      )) })
    ] })
  ] });
}
function ColumnLabel({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest mb-4 text-gold", children });
}
function PortfolioPage() {
  const { data: perf, isLoading: perfLoading } = usePerformanceMetrics();
  const { data: capital, isLoading: capitalLoading } = useInvestorCapital();
  const { t, formatCurrency } = useLocale();
  const fmtMoney = (n) => n === void 0 || n === null ? "—" : formatCurrency(n);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "portfolio.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-display uppercase tracking-[0.18em] mb-1 text-gold", children: "Victorium Capital" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-3xl text-foreground tracking-tight leading-tight", children: t.portfolio.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1.5 font-body text-muted-foreground", children: t.portfolio.subtitle })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "portfolio.performance.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: t.portfolio.performanceMetrics,
          className: "mb-6"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: t.portfolio.netYield,
            value: fmt(perf == null ? void 0 : perf.netYield),
            tooltip: t.portfolio.netYieldTooltip,
            loading: perfLoading,
            accentColor: COLORS.gold
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: t.portfolio.grossYield,
            value: fmt(perf == null ? void 0 : perf.grossYield),
            tooltip: t.portfolio.grossYieldTooltip,
            loading: perfLoading
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: t.portfolio.cashOnCash,
            value: fmt(perf == null ? void 0 : perf.cashOnCashReturn),
            accentColor: COLORS.positive,
            loading: perfLoading
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: t.portfolio.portfolioIrr,
            value: fmt(perf == null ? void 0 : perf.portfolioIRR),
            accentColor: COLORS.gold,
            loading: perfLoading,
            sub: t.portfolio.internalRateOfReturn,
            highlight: true
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: t.portfolio.equityMultiple,
            value: (perf == null ? void 0 : perf.equityMultiple) ? `${perf.equityMultiple.toFixed(2)}x` : "—",
            loading: perfLoading
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MetricCard,
          {
            label: t.portfolio.appreciation,
            value: fmt(perf == null ? void 0 : perf.appreciationSinceAcquisition),
            accentColor: COLORS.positive,
            loading: perfLoading,
            sub: t.portfolio.appreciationSince
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          LtvCard,
          {
            value: perf == null ? void 0 : perf.ltv,
            loading: perfLoading,
            labels: {
              conservative: t.portfolio.conservativeLeverage,
              moderate: t.portfolio.moderateLeverage,
              high: t.portfolio.highLeverage
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DscrCard,
          {
            value: perf == null ? void 0 : perf.dscr,
            loading: perfLoading,
            labels: {
              healthy: t.portfolio.healthyCoverage,
              adequate: t.portfolio.adequateMonitor,
              below: t.portfolio.belowThreshold
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 md:col-span-3 xl:col-span-4 rounded-xl p-5 transition-smooth glass-card border-primary/25", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground", children: t.portfolio.equityCreated }),
          perfLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-40 bg-muted/30 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-4 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kpi-number text-4xl leading-none text-gold", children: fmtMoney(perf == null ? void 0 : perf.equityCreated) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mb-1 font-display text-muted-foreground", children: t.portfolio.appreciationSince })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "portfolio.capital.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: t.portfolio.capitalStructure, className: "mb-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "portfolio.capital.overview", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ColumnLabel, { children: t.portfolio.capitalOverview }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              label: t.portfolio.totalCapitalInvested,
              value: fmtMoney(capital == null ? void 0 : capital.totalCapitalInvested),
              loading: capitalLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              label: t.portfolio.capitalReturned,
              value: fmtMoney(capital == null ? void 0 : capital.capitalReturned),
              loading: capitalLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              label: t.portfolio.currentEquity,
              value: fmtMoney(capital == null ? void 0 : capital.currentEquity),
              accentColor: COLORS.gold,
              loading: capitalLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              label: t.portfolio.ownershipPct,
              value: fmt(capital == null ? void 0 : capital.ownershipPercentage),
              loading: capitalLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              label: t.portfolio.preferredReturn,
              value: fmtMoney(capital == null ? void 0 : capital.preferredReturnAccrued),
              loading: capitalLoading,
              sub: t.portfolio.preferredReturnSub
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          CapitalDonut,
          {
            invested: (capital == null ? void 0 : capital.totalCapitalInvested) ?? 0,
            returned: (capital == null ? void 0 : capital.capitalReturned) ?? 0,
            equity: (capital == null ? void 0 : capital.currentEquity) ?? 0,
            loading: capitalLoading,
            labels: {
              invested: t.portfolio.capitalInvested,
              returned: t.portfolio.capitalReturnedLabel,
              equity: t.portfolio.currentEquityLabel
            },
            formatCurrency: (n) => formatCurrency(n),
            title: t.portfolio.capitalStructure
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "space-y-3",
            "data-ocid": "portfolio.distributions.overview",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ColumnLabel, { children: t.portfolio.distributionsSection }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MetricCard,
                {
                  label: t.portfolio.distributionsPaid,
                  value: fmtMoney(capital == null ? void 0 : capital.distributionsPaid),
                  loading: capitalLoading
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MetricCard,
                {
                  label: t.portfolio.distributionsPending,
                  value: fmtMoney(capital == null ? void 0 : capital.distributionsPending),
                  loading: capitalLoading
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MetricCard,
                {
                  label: t.portfolio.nextDistributionDate,
                  value: (capital == null ? void 0 : capital.nextDistributionDate) || "—",
                  loading: capitalLoading
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl p-5 transition-smooth glass-card border-primary/25", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest mb-2.5 text-muted-foreground", children: t.portfolio.projectedAnnualPayout }),
                capitalLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-32 bg-muted/30 rounded" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kpi-number text-3xl leading-none text-gold", children: fmtMoney(capital == null ? void 0 : capital.projectedAnnualPayout) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] mt-2 font-display text-muted-foreground", children: t.portfolio.annualDistributionForecast })
                ] })
              ] })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  PortfolioPage
};
