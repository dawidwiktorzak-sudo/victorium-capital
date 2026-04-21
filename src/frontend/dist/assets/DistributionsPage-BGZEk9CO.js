import { c as createLucideIcon, aC as useDistributions, az as useInvestorCapital, u as useLocale, r as reactExports, j as jsxRuntimeExports, D as DollarSign, T as TrendingUp, h as ChartColumn, S as Skeleton, C as COLORS } from "./index-D0QawFnN.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { D as Download } from "./download-_l9jhuY4.js";
import { C as Clock } from "./clock-BrDGVc_o.js";
import { R as ResponsiveContainer, T as Tooltip, B as Bar, C as Cell } from "./generateCategoricalChart-DVM6_zNO.js";
import { B as BarChart } from "./BarChart-C5u22Dwo.js";
import { C as CartesianGrid } from "./CartesianGrid-DvAbJtRK.js";
import { X as XAxis, Y as YAxis } from "./YAxis-q5CndTrT.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode);
const PERIOD_LABELS = {
  all: "All Time",
  ytd: "YTD",
  q1: "Q1",
  q2: "Q2",
  q3: "Q3",
  q4: "Q4"
};
function CustomTooltip({
  active,
  payload,
  formatCurrency
}) {
  if (!active || !(payload == null ? void 0 : payload.length)) return null;
  const d = payload[0].payload;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-lg px-3 py-2 text-sm shadow-lg",
      style: {
        background: COLORS.tooltipBg,
        border: `1px solid ${COLORS.tooltipBorder}`
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-[10px] uppercase tracking-widest mb-1", children: [
          d.month,
          " ",
          d.year
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-black text-gold", children: formatCurrency(d.amount) })
      ]
    }
  );
}
function DistStatusBadge({
  status,
  labels
}) {
  const STATUS_CONFIG = {
    Paid: {
      label: labels.paid,
      bg: COLORS.positiveSubtle,
      text: COLORS.positiveBright,
      border: "oklch(0.62 0.18 145 / 0.35)"
    },
    Pending: {
      label: labels.pending,
      bg: COLORS.warningSubtle,
      text: COLORS.warning,
      border: "oklch(0.68 0.17 70 / 0.35)"
    },
    Scheduled: {
      label: labels.scheduled,
      bg: COLORS.goldSubtle,
      text: COLORS.gold,
      border: "oklch(0.675 0.115 62 / 0.35)"
    }
  };
  const cfg = STATUS_CONFIG[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center text-[10px] font-display font-bold uppercase tracking-widest px-2 py-0.5 rounded",
      style: {
        background: cfg.bg,
        color: cfg.text,
        border: `1px solid ${cfg.border}`
      },
      children: cfg.label
    }
  );
}
function StatCard({
  label,
  value,
  icon,
  highlight,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card stats-strip",
      style: highlight ? {
        borderColor: "oklch(0.675 0.115 62 / 0.3)"
      } : void 0,
      "data-ocid": `distributions.kpi.${label.toLowerCase().replace(/\s+/g, "_")}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between w-full mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stats-strip-label", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-7 h-7 rounded-lg flex items-center justify-center text-gold",
              style: { background: COLORS.goldSubtle },
              children: icon
            }
          )
        ] }),
        loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-36 bg-muted/40" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: highlight ? "stats-strip-value" : "stats-strip-value stats-strip-value--white",
            children: value
          }
        )
      ]
    }
  );
}
function exportCsv(data) {
  const header = ["Date", "Description", "Amount", "Status"];
  const rows = data.map((d) => [
    d.date,
    `"${d.description.replace(/"/g, '""')}"`,
    d.amount.toString(),
    d.status
  ]);
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `victorium-distributions-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
function DistributionsPage() {
  const { data: distributions, isLoading } = useDistributions();
  const { data: capital, isLoading: capitalLoading } = useInvestorCapital();
  const { t, formatCurrency } = useLocale();
  const [activePeriod, setActivePeriod] = reactExports.useState("all");
  const months = t.months;
  const sorted = reactExports.useMemo(
    () => distributions ? [...distributions].sort((a, b) => b.date.localeCompare(a.date)) : [],
    [distributions]
  );
  const filteredRows = reactExports.useMemo(() => {
    if (activePeriod === "all") return sorted;
    const year = (/* @__PURE__ */ new Date()).getFullYear().toString();
    if (activePeriod === "ytd")
      return sorted.filter((d) => d.date.startsWith(year));
    const qMap = {
      q1: ["01", "02", "03"],
      q2: ["04", "05", "06"],
      q3: ["07", "08", "09"],
      q4: ["10", "11", "12"]
    };
    const months_ = qMap[activePeriod] ?? [];
    return sorted.filter((d) => {
      if (!d.date.startsWith(year)) return false;
      const m = d.date.slice(5, 7);
      return months_.includes(m);
    });
  }, [sorted, activePeriod]);
  const upcoming = reactExports.useMemo(
    () => sorted.filter((d) => d.status === "Scheduled" || d.status === "Pending").slice(0, 3),
    [sorted]
  );
  const ytd = reactExports.useMemo(() => {
    const year = (/* @__PURE__ */ new Date()).getFullYear().toString();
    return (distributions == null ? void 0 : distributions.filter((d) => d.status === "Paid" && d.date.startsWith(year)).reduce((s, d) => s + d.amount, 0)) ?? 0;
  }, [distributions]);
  const lastDistribution = reactExports.useMemo(
    () => sorted.find((d) => d.status === "Paid"),
    [sorted]
  );
  const chartData = reactExports.useMemo(() => {
    const now = /* @__PURE__ */ new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
      const year = d.getFullYear();
      const month = d.getMonth();
      const label = months[month] ?? String(month + 1);
      const prefix = `${year}-${String(month + 1).padStart(2, "0")}`;
      const amount = (distributions == null ? void 0 : distributions.filter(
        (dist) => dist.status === "Paid" && dist.date.startsWith(prefix)
      ).reduce((s, dist) => s + dist.amount, 0)) ?? 0;
      return { month: label, year, amount };
    });
  }, [distributions, months]);
  const handleExport = reactExports.useCallback(() => {
    if (filteredRows.length) exportCsv(filteredRows);
  }, [filteredRows]);
  const kpiLoading = isLoading || capitalLoading;
  const statusLabels = {
    paid: t.distributions.statusPaid,
    pending: t.distributions.statusPending,
    scheduled: t.distributions.statusScheduled
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "distributions.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        title: t.distributions.title,
        subtitle: t.distributions.subtitle,
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: handleExport,
            disabled: !filteredRows.length,
            className: "btn-gold flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed",
            "data-ocid": "distributions.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
              t.distributions.exportCsv
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-5 gap-3",
        "data-ocid": "distributions.summary",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t.distributions.lastDistribution,
              value: formatCurrency((lastDistribution == null ? void 0 : lastDistribution.amount) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-3.5 h-3.5" }),
              loading: kpiLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t.distributions.ytdDistributions,
              value: formatCurrency(ytd),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5" }),
              loading: kpiLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t.distributions.pending,
              value: formatCurrency((capital == null ? void 0 : capital.distributionsPending) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
              loading: kpiLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t.distributions.nextDistribution,
              value: (capital == null ? void 0 : capital.nextDistributionDate) || "—",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5" }),
              loading: kpiLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: t.distributions.projectedAnnual,
              value: formatCurrency((capital == null ? void 0 : capital.projectedAnnualPayout) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "w-3.5 h-3.5" }),
              highlight: true,
              loading: kpiLoading
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6", "data-ocid": "distributions.chart", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-sm text-foreground tracking-tight", children: t.distributions.twelvemonthHistory }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: t.distributions.paidDistributionsByMonth })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold", children: t.distributions.paidOnly })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full bg-muted/40 rounded-lg" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 210, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        BarChart,
        {
          data: chartData,
          barSize: 22,
          margin: { top: 4, right: 4, left: 0, bottom: 0 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CartesianGrid,
              {
                vertical: false,
                strokeDasharray: "3 3",
                stroke: COLORS.borderDivider
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              XAxis,
              {
                dataKey: "month",
                tick: {
                  fill: COLORS.tick,
                  fontSize: 11,
                  fontFamily: "General Sans"
                },
                axisLine: false,
                tickLine: false
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              YAxis,
              {
                tickFormatter: (v) => v === 0 ? "0" : formatCurrency(v),
                tick: {
                  fill: COLORS.tick,
                  fontSize: 11,
                  fontFamily: "JetBrains Mono"
                },
                axisLine: false,
                tickLine: false,
                width: 64
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Tooltip,
              {
                content: /* @__PURE__ */ jsxRuntimeExports.jsx(CustomTooltip, { formatCurrency }),
                cursor: { fill: COLORS.goldSubtle }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "amount", radius: [4, 4, 0, 0], children: chartData.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Cell,
              {
                fill: entry.amount > 0 ? COLORS.chartGold : COLORS.chartGrey,
                opacity: entry.amount > 0 ? 1 : 0.35
              },
              `${entry.year}-${entry.month}`
            )) })
          ]
        }
      ) })
    ] }),
    (upcoming.length > 0 || isLoading) && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "distributions.upcoming", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          title: t.distributions.upcomingDistributions,
          className: "mb-5"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: isLoading ? [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 bg-muted/40 rounded-xl" }, k)) : upcoming.map((d, i) => {
        const isPending = d.status === "Pending";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl p-4 flex flex-col gap-2 transition-smooth hover:scale-[1.01]",
            style: {
              background: isPending ? COLORS.warningSubtle : COLORS.goldSubtle,
              border: `1px solid ${isPending ? "oklch(0.68 0.17 70 / 0.28)" : COLORS.goldBorder}`
            },
            "data-ocid": `distributions.upcoming.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-muted-foreground", children: d.date }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DistStatusBadge,
                  {
                    status: d.status,
                    labels: statusLabels
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "stats-strip-value text-2xl", children: formatCurrency(d.amount) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: d.description })
            ]
          },
          d.id.toString()
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "distributions.history", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4 flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center gap-1.5",
            "data-ocid": "distributions.period_filters",
            children: Object.keys(PERIOD_LABELS).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActivePeriod(p),
                className: "btn-gold text-[11px] px-3 py-1.5",
                style: activePeriod === p ? {
                  background: COLORS.goldSubtle,
                  borderColor: COLORS.gold
                } : void 0,
                "data-ocid": `distributions.filter.${p}`,
                children: PERIOD_LABELS[p]
              },
              p
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: t.distributions.records(filteredRows.length) })
      ] }),
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3, 4, 5].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 bg-muted/40 rounded-lg" }, k)) }),
      !isLoading && filteredRows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass-card rounded-xl p-14 text-center",
          "data-ocid": "distributions.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4",
                style: { background: COLORS.goldSubtle },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-5 h-5 text-gold" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mb-1", children: t.distributions.noDistributions }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t.distributions.noDistributionsDesc })
          ]
        }
      ),
      !isLoading && filteredRows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "glass-card rounded-xl overflow-hidden",
          "data-ocid": "distributions.table",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border/20 bg-muted/20", children: [
              { label: t.distributions.tableDate, align: "left" },
              { label: t.distributions.tableDescription, align: "left" },
              { label: t.distributions.tableAmount, align: "right" },
              { label: t.distributions.tableStatus, align: "right" }
            ].map(({ label, align }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "th",
              {
                className: `px-5 py-3.5 font-display font-bold text-[10px] uppercase tracking-[0.14em] text-${align === "right" ? "right" : "left"} text-muted-foreground`,
                children: label
              },
              label
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filteredRows.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "transition-colors-fast hover:bg-primary/5 border-b border-border/10 last:border-0",
                "data-ocid": `distributions.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-muted-foreground font-mono text-xs whitespace-nowrap", children: d.date }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-foreground min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate block max-w-xs", children: d.description }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right font-mono font-bold text-sm whitespace-nowrap text-gold", children: formatCurrency(d.amount) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    DistStatusBadge,
                    {
                      status: d.status,
                      labels: statusLabels
                    }
                  ) })
                ]
              },
              d.id.toString()
            )) })
          ] })
        }
      )
    ] })
  ] });
}
export {
  DistributionsPage
};
