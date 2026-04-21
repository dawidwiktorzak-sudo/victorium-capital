import { c as createLucideIcon, N as useParams, O as useRouter, P as useIsAdmin, Q as useRemoveInvestment, r as reactExports, R as useGetInvestment, j as jsxRuntimeExports, C as COLORS, L as Link, M as LayoutDashboard, T as TrendingUp, h as ChartColumn, y as cn, p as Button, S as Skeleton } from "./index-D0QawFnN.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { A as ArrowLeft } from "./arrow-left-B6rZtesE.js";
import { C as Calendar } from "./calendar-BN4-z8LL.js";
import { C as Clock } from "./clock-BrDGVc_o.js";
import { P as Pencil } from "./pencil-CoDsv8mh.js";
import { T as Trash2 } from "./trash-2-CdE8W8jA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 18V6", key: "zqpxq5" }]
];
const CircleDollarSign = createLucideIcon("circle-dollar-sign", __iconNode);
function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}
function formatDate(ns) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(Number(ns / 1000000n)));
}
function calcCompound(principal, ratePercent, years) {
  const total = principal * (1 + ratePercent / 100) ** years;
  return { total: Math.round(total), gain: Math.round(total - principal) };
}
const riskConfig = {
  Low: {
    label: "Low Risk",
    bg: "bg-[oklch(0.62_0.18_145/0.12)]",
    text: "text-[oklch(0.72_0.15_145)]",
    border: "border-[oklch(0.62_0.18_145/0.30)]"
  },
  Medium: {
    label: "Medium Risk",
    bg: "bg-[oklch(0.72_0.18_55/0.12)]",
    text: "text-[oklch(0.82_0.16_55)]",
    border: "border-[oklch(0.72_0.18_55/0.30)]"
  },
  High: {
    label: "High Risk",
    bg: "bg-destructive/12",
    text: "text-destructive",
    border: "border-destructive/30"
  }
};
function RiskBadge({ level }) {
  const cfg = riskConfig[level] ?? riskConfig.Medium;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-3 py-1.5 rounded-full text-xs font-display font-semibold border",
        cfg.bg,
        cfg.text,
        cfg.border
      ),
      children: cfg.label
    }
  );
}
function StatCard({
  icon: Icon,
  label,
  value,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col gap-2 rounded-xl p-4 border transition-smooth",
        accent ? "border-[oklch(0.675_0.115_62/0.35)] bg-[oklch(0.675_0.115_62/0.07)]" : "border-[oklch(0.675_0.115_62/0.12)] bg-[oklch(0.10_0.003_60)]"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: cn("w-4 h-4", accent && "text-gold") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display uppercase tracking-widest", children: label })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: cn(
              "text-xl font-display font-bold tabular-nums",
              accent ? "text-gold" : "text-foreground"
            ),
            children: value
          }
        )
      ]
    }
  );
}
function GoldDivider() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-full rounded-full",
      style: {
        height: "1px",
        background: "linear-gradient(to right, transparent, oklch(0.675 0.115 62 / 0.4), transparent)"
      },
      "aria-hidden": "true"
    }
  );
}
function formatPeriodLabel(months) {
  if (months % 12 === 0) {
    const yrs = months / 12;
    return yrs === 1 ? "1 Year" : `${yrs} Years`;
  }
  return `${months} Months`;
}
function getProjectionPeriods(timelineMonths) {
  const total = Math.max(1, Number(timelineMonths));
  let candidateMonths;
  if (total <= 6) {
    candidateMonths = [total];
  } else if (total <= 12) {
    candidateMonths = [6, total];
  } else if (total <= 24) {
    candidateMonths = [6, 12, 18, total].filter((m) => m <= total);
  } else if (total <= 36) {
    candidateMonths = [6, 12, 24, total].filter((m) => m <= total);
  } else if (total <= 60) {
    const steps = [];
    for (let m = 12; m < total; m += 12) steps.push(m);
    steps.push(total);
    candidateMonths = steps;
  } else if (total <= 120) {
    const steps = [];
    for (let m = 24; m < total; m += 24) steps.push(m);
    steps.push(total);
    candidateMonths = steps;
  } else {
    const steps = [];
    for (let m = 60; m < total; m += 60) steps.push(m);
    steps.push(total);
    candidateMonths = steps;
  }
  const unique = [...new Set(candidateMonths)].sort((a, b) => a - b);
  return unique.slice(0, 5).map((m) => ({
    label: formatPeriodLabel(m),
    months: m,
    years: m / 12
  }));
}
function ReturnCalculator({ investment }) {
  const [rawAmount, setRawAmount] = reactExports.useState(
    String(investment.minimumInvestment)
  );
  const amount = reactExports.useMemo(() => {
    const n = Number.parseFloat(rawAmount.replace(/[^0-9.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [rawAmount]);
  const periods = reactExports.useMemo(
    () => getProjectionPeriods(investment.timelineMonths),
    [investment.timelineMonths]
  );
  const projections = reactExports.useMemo(
    () => periods.map((p) => ({
      ...p,
      result: calcCompound(amount, investment.expectedReturnPercent, p.years)
    })),
    [periods, amount, investment.expectedReturnPercent]
  );
  const colsClass = projections.length <= 2 ? "grid-cols-2" : projections.length === 3 ? "grid-cols-3" : projections.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card",
      style: { padding: "1.5rem" },
      "data-ocid": "return-calculator",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Return Calculator", className: "mb-6" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "invest-amount",
              className: "text-[10px] font-display uppercase tracking-[0.18em] text-muted-foreground block",
              children: "Investment Amount"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-display",
                "aria-hidden": "true",
                children: "$"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "invest-amount",
                "data-ocid": "calc-amount-input",
                type: "text",
                inputMode: "decimal",
                value: rawAmount,
                onChange: (e) => setRawAmount(e.target.value),
                placeholder: String(investment.minimumInvestment),
                className: "w-full pl-8 pr-4 py-3 rounded-lg font-display text-foreground text-sm transition-smooth focus:outline-none",
                style: {
                  background: "oklch(0.09 0.002 60)",
                  border: "1px solid oklch(0.675 0.115 62 / 0.22)",
                  boxShadow: "none"
                },
                onFocus: (e) => {
                  e.currentTarget.style.borderColor = "oklch(0.675 0.115 62 / 0.6)";
                  e.currentTarget.style.boxShadow = "0 0 0 2px oklch(0.675 0.115 62 / 0.12)";
                },
                onBlur: (e) => {
                  e.currentTarget.style.borderColor = "oklch(0.675 0.115 62 / 0.22)";
                  e.currentTarget.style.boxShadow = "none";
                }
              }
            )
          ] }),
          amount > 0 && amount < investment.minimumInvestment && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-xs text-destructive font-display",
              "data-ocid": "calc-min-error",
              children: [
                "Minimum investment is ",
                formatCurrency(investment.minimumInvestment)
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid ${colsClass} gap-3`, children: projections.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col gap-1.5 rounded-lg p-3",
            style: {
              background: "oklch(0.09 0.002 60)",
              border: "1px solid oklch(0.675 0.115 62 / 0.15)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display uppercase tracking-[0.14em] text-muted-foreground", children: p.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-gold text-lg leading-none tabular-nums", children: [
                "+",
                formatCurrency(p.result.gain)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                "Total:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold tabular-nums", children: formatCurrency(p.result.total) })
              ] })
            ]
          },
          p.months
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 text-xs text-muted-foreground leading-relaxed font-body", children: [
          "Projections assume ",
          investment.expectedReturnPercent,
          "% annual return, compounded yearly, over the project's",
          " ",
          Number(investment.timelineMonths),
          "-month timeline. These are estimates only and do not guarantee future performance."
        ] })
      ]
    }
  );
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 bg-muted/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-2/3 bg-muted/50" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 bg-muted/50 rounded-xl" }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 bg-muted/50 rounded-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 bg-muted/50 rounded-xl" })
  ] });
}
function NotFound({ onBack }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 gap-6 text-center",
      "data-ocid": "investment-not-found",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-16 h-16 rounded-2xl flex items-center justify-center",
            style: {
              background: "oklch(0.12 0.003 60)",
              border: "1px solid oklch(0.675 0.115 62 / 0.15)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleDollarSign, { className: "w-8 h-8 text-muted-foreground" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-display font-bold text-foreground", children: "Project Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm font-body", children: "This investment opportunity doesn't exist or may have been removed." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "btn-gold flex items-center gap-2",
            "data-ocid": "back-to-projects-404",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              "Back to Projects"
            ]
          }
        )
      ]
    }
  );
}
function InvestmentDetailPage() {
  const { investmentId } = useParams({ strict: false });
  const router = useRouter();
  const { data: isAdmin } = useIsAdmin();
  const removeInvestment = useRemoveInvestment();
  const id = reactExports.useMemo(() => {
    const n = Number.parseInt(investmentId, 10);
    return Number.isFinite(n) ? BigInt(n) : void 0;
  }, [investmentId]);
  const { data: investment, isLoading } = useGetInvestment(id);
  const handleBack = () => router.history.back();
  async function handleDelete() {
    if (!id || !window.confirm("Remove this investment opportunity?")) return;
    await removeInvestment.mutateAsync(id);
    router.navigate({ to: "/portal/projects" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen",
      style: { background: COLORS.bgDark },
      "data-ocid": "investment-detail-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "nav",
          {
            className: "sticky top-0 z-50 border-b backdrop-blur-sm",
            style: {
              background: "oklch(0.09 0.002 60 / 0.92)",
              borderColor: "oklch(0.675 0.115 62 / 0.18)"
            },
            "data-ocid": "detail-topnav",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-6 h-11 flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs font-display", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/dashboard",
                    className: "flex items-center gap-1.5 text-muted-foreground hover:text-gold transition-colors duration-200 font-semibold uppercase tracking-widest group",
                    "data-ocid": "nav-dashboard-link",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Dashboard" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "mx-1.5",
                    style: { color: "oklch(0.675 0.115 62 / 0.3)" },
                    children: "/"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: handleBack,
                    className: "flex items-center gap-1.5 text-muted-foreground hover:text-gold transition-colors duration-200 font-semibold uppercase tracking-widest",
                    "data-ocid": "nav-projects-link",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Projects" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[10px] font-display font-semibold uppercase tracking-[0.25em] hidden sm:block",
                  style: { color: "oklch(0.675 0.115 62 / 0.5)" },
                  children: "Victorium Capital · Investor Portal"
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-[1400px] mx-auto px-6 py-10 space-y-8", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {}) : !investment ? /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, { onBack: handleBack }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: String(investment.riskLevel) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-display border",
                  style: {
                    color: "oklch(0.55 0 0)",
                    borderColor: "oklch(0.675 0.115 62 / 0.15)",
                    background: "oklch(0.12 0.003 60)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3 h-3" }),
                    "Listed ",
                    formatDate(investment.createdAt)
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display font-black uppercase text-foreground leading-tight tracking-[0.08em]",
                style: { fontSize: "clamp(1.75rem, 4vw, 2.75rem)" },
                children: investment.name
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "font-mono font-bold text-gold tabular-nums leading-none",
                  style: { fontSize: "3rem" },
                  children: [
                    investment.expectedReturnPercent,
                    "%"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-display uppercase tracking-widest", children: "p.a. expected return" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {})
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: TrendingUp,
                label: "Expected Return",
                value: `${investment.expectedReturnPercent}% p.a.`,
                accent: true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: CircleDollarSign,
                label: "Min. Investment",
                value: formatCurrency(investment.minimumInvestment)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: Clock,
                label: "Timeline",
                value: `${Number(investment.timelineMonths)} months`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                icon: ChartColumn,
                label: "Risk Level",
                value: String(investment.riskLevel)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "About This Opportunity", className: "mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground leading-relaxed whitespace-pre-line font-body pt-2", children: investment.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ReturnCalculator, { investment }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Risk Analysis", className: "mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GoldDivider, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2", children: [
              {
                level: "Low",
                label: "Low Risk",
                desc: "Capital preservation focus, steady yields."
              },
              {
                level: "Medium",
                label: "Medium Risk",
                desc: "Balanced growth and income, moderate volatility."
              },
              {
                level: "High",
                label: "High Risk",
                desc: "High return potential, significant capital at risk."
              }
            ].map((r) => {
              const isActive = String(investment.riskLevel) === r.level;
              const cfg = riskConfig[r.level] ?? riskConfig.Medium;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: cn(
                    "rounded-lg p-4 border transition-smooth",
                    cfg.bg,
                    cfg.border,
                    isActive ? "opacity-100" : "opacity-40"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: cn(
                          "font-display font-semibold text-sm mb-1",
                          cfg.text
                        ),
                        children: r.label
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: r.desc }),
                    isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: cn(
                          "mt-2 inline-block text-[10px] font-display font-bold uppercase tracking-widest",
                          cfg.text
                        ),
                        children: "✓ This Project"
                      }
                    )
                  ]
                },
                r.level
              );
            }) })
          ] }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/portal/admin",
                className: "btn-gold flex items-center gap-2",
                "data-ocid": "edit-investment-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" }),
                  "Edit Project"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "destructive",
                size: "sm",
                onClick: handleDelete,
                disabled: removeInvestment.isPending,
                className: "flex items-center gap-2 uppercase tracking-wider text-xs font-display",
                "data-ocid": "delete-investment-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }),
                  removeInvestment.isPending ? "Removing…" : "Remove Project"
                ]
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "footer",
          {
            className: "border-t mt-16",
            style: {
              background: "oklch(0.09 0.002 60 / 0.6)",
              borderColor: "oklch(0.675 0.115 62 / 0.10)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 py-5 text-center text-xs text-muted-foreground font-display", children: [
              "© ",
              (/* @__PURE__ */ new Date()).getFullYear(),
              ".",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "hover:text-gold transition-colors-fast",
                  children: "Built with love using caffeine.ai"
                }
              )
            ] })
          }
        )
      ]
    }
  );
}
export {
  InvestmentDetailPage
};
