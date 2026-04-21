import { c as createLucideIcon, K as useListInvestments, u as useLocale, j as jsxRuntimeExports, C as COLORS, L as Link, M as LayoutDashboard, S as Skeleton, W as Wallet, T as TrendingUp, D as DollarSign, y as cn } from "./index-D0QawFnN.js";
import { K as KpiCard } from "./KpiCard-Bv6Z5S8m.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { A as ArrowLeft } from "./arrow-left-B6rZtesE.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-By8Q8UEj.js";
import { A as ArrowRight } from "./arrow-right-ByYXteDG.js";
import { C as Clock } from "./clock-BrDGVc_o.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode);
const riskStyles = {
  Low: {
    dot: "bg-[oklch(0.62_0.18_145)]",
    bg: "bg-[oklch(0.62_0.18_145/0.10)]",
    text: "text-[oklch(0.72_0.15_145)]",
    border: "border-[oklch(0.62_0.18_145/0.30)]"
  },
  Medium: {
    dot: "bg-[oklch(0.72_0.18_55)]",
    bg: "bg-[oklch(0.72_0.18_55/0.10)]",
    text: "text-[oklch(0.82_0.16_55)]",
    border: "border-[oklch(0.72_0.18_55/0.30)]"
  },
  High: {
    dot: "bg-destructive",
    bg: "bg-destructive/10",
    text: "text-destructive",
    border: "border-destructive/30"
  }
};
function RiskBadge({ level, label }) {
  const s = riskStyles[level ?? "Medium"] ?? riskStyles.Medium;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-display font-semibold border",
        s.bg,
        s.text,
        s.border
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("w-1.5 h-1.5 rounded-full shrink-0", s.dot) }),
        label
      ]
    }
  );
}
function InvestmentCard({
  inv,
  t,
  formatCurrency
}) {
  const excerpt = inv.description.length > 110 ? `${inv.description.slice(0, 107)}…` : inv.description;
  const riskLabel = inv.riskLevel === "Low" ? t.portal.riskLowLabel : inv.riskLevel === "High" ? t.portal.riskHighLabel : t.portal.riskMediumLabel;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: "glass-card flex flex-col overflow-hidden transition-smooth group",
      "data-ocid": "investment-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-[3px] w-full",
            style: {
              background: "linear-gradient(90deg, transparent 0%, oklch(0.675 0.115 62 / 0.6) 50%, transparent 100%)",
              opacity: 0.7
            },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col gap-4 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground uppercase leading-snug line-clamp-2 min-w-0 tracking-wide", children: inv.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: String(inv.riskLevel), label: riskLabel })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed flex-1 font-body", children: excerpt }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg px-4 py-3 flex items-end justify-between gap-4",
              style: {
                background: "oklch(0.675 0.115 62 / 0.05)",
                border: "1px solid oklch(0.675 0.115 62 / 0.18)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-display uppercase tracking-[0.18em] text-muted-foreground", children: t.portal.expectedReturn }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "font-mono font-bold text-gold leading-none tabular-nums",
                      style: { fontSize: "2.25rem" },
                      children: [
                        inv.expectedReturnPercent.toFixed(1),
                        "%"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  TrendingUp,
                  {
                    className: "w-8 h-8 shrink-0",
                    style: { color: "oklch(0.675 0.115 62 / 0.25)" }
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "grid grid-cols-2 gap-x-4 gap-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("dt", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-3 h-3" }),
                t.portal.minInvestment
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-display font-semibold text-sm text-foreground tabular-nums", children: formatCurrency(inv.minimumInvestment) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("dt", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                t.portal.timeline
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { className: "font-display font-semibold text-sm text-foreground tabular-nums", children: [
                inv.timelineMonths,
                " ",
                t.portal.months
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/portal/projects/$investmentId",
            params: { investmentId: String(inv.id) },
            className: "btn-gold flex items-center justify-center gap-2 w-full py-2.5",
            style: { borderRadius: "0.5rem" },
            "data-ocid": "view-details-btn",
            children: [
              t.portal.viewDetails,
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
            ]
          }
        ) })
      ]
    }
  );
}
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-5 flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40 bg-muted/60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full bg-muted/60" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full bg-muted/60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-5/6 bg-muted/60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3/4 bg-muted/60" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg bg-muted/60" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 bg-muted/60 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 bg-muted/60 rounded-lg" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg bg-muted/60" })
  ] });
}
function VCMono({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 80 80",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M10 18 L40 62 L70 18",
            stroke: "oklch(0.675 0.115 62)",
            strokeWidth: "7",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            fill: "none"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M58 22 A22 22 0 1 0 58 58",
            stroke: "oklch(0.675 0.115 62 / 0.5)",
            strokeWidth: "5",
            strokeLinecap: "round",
            fill: "none"
          }
        )
      ]
    }
  );
}
function computeKpis(investments) {
  if (!investments.length) return { count: 0, avgReturn: 0, minInvestment: 0 };
  const count = investments.length;
  const avgReturn = investments.reduce((s, i) => s + i.expectedReturnPercent, 0) / count;
  const minInvestment = Math.min(
    ...investments.map((i) => i.minimumInvestment)
  );
  return { count, avgReturn, minInvestment };
}
function InvestmentPortalPage() {
  const { data: investments = [], isLoading } = useListInvestments();
  const { t, formatCurrency } = useLocale();
  const { count, avgReturn, minInvestment } = computeKpis(investments);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen",
      style: { background: COLORS.bgDark },
      "data-ocid": "investment-portal-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "nav",
          {
            className: "sticky top-0 z-50 border-b backdrop-blur-sm",
            style: {
              background: "oklch(0.09 0.002 60 / 0.92)",
              borderColor: "oklch(0.675 0.115 62 / 0.18)"
            },
            "data-ocid": "portal-topnav",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/dashboard",
                  className: "btn-gold flex items-center gap-2 py-1.5 px-3 text-xs",
                  "data-ocid": "back-to-dashboard-link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t.portal.backToDashboard })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-[10px] font-display font-semibold uppercase tracking-[0.28em] hidden sm:block",
                  style: { color: "oklch(0.675 0.115 62 / 0.5)" },
                  children: [
                    "Victorium Capital · ",
                    t.portal.title
                  ]
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "relative overflow-hidden py-20 md:py-28",
            style: {
              background: "linear-gradient(160deg, oklch(0.075 0.003 60) 0%, oklch(0.10 0.005 62) 55%, oklch(0.08 0.002 60) 100%)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none",
                  "aria-hidden": "true",
                  style: {
                    background: "radial-gradient(ellipse 70% 50% at 50% 0%, oklch(0.675 0.115 62 / 0.07) 0%, transparent 70%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none",
                  "aria-hidden": "true",
                  style: {
                    backgroundImage: "repeating-linear-gradient(0deg, rgba(196,168,74,0.03) 0px, rgba(196,168,74,0.03) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, rgba(196,168,74,0.03) 0px, rgba(196,168,74,0.03) 1px, transparent 1px, transparent 48px)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-20 h-20 rounded-2xl flex items-center justify-center gold-glow",
                    style: {
                      background: "oklch(0.12 0.003 60)",
                      border: "1px solid oklch(0.675 0.115 62 / 0.25)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(VCMono, { className: "w-12 h-12" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold", children: "Victorium Capital" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h1",
                  {
                    className: "brand-heading text-foreground max-w-3xl leading-tight",
                    style: { fontSize: "clamp(2rem, 5vw, 3.5rem)" },
                    children: [
                      t.portal.title.split(" ")[0],
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: t.portal.title.split(" ").slice(1).join(" ") })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base text-muted-foreground max-w-xl leading-relaxed font-body", children: t.portal.subtitle }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "#projects",
                    className: "btn-gold mt-2 flex items-center gap-2 px-7 py-3 text-sm",
                    style: { borderRadius: "0.625rem" },
                    "data-ocid": "hero-cta",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-4 h-4" }),
                      t.portal.browseProjects
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "border-b",
            style: {
              background: "oklch(0.10 0.003 60 / 0.8)",
              borderColor: "oklch(0.675 0.115 62 / 0.12)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: ["k1", "k2", "k3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 bg-muted/40 rounded-lg" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
                "data-ocid": "kpi-strip",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    KpiCard,
                    {
                      label: t.portal.activeProjects,
                      value: String(count),
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-4 h-4" }),
                      accent: true
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    KpiCard,
                    {
                      label: t.portal.avgExpectedReturn,
                      value: `${avgReturn.toFixed(1)}%`,
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-4 h-4" }),
                      trend: "up"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    KpiCard,
                    {
                      label: t.portal.minInvestmentAvailable,
                      value: minInvestment > 0 ? formatCurrency(minInvestment) : "—",
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4" })
                    }
                  )
                ]
              }
            ) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            id: "projects",
            className: "max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SectionHeader,
                {
                  title: t.portal.currentProjects,
                  subtitle: isLoading ? t.portal.loadingOpportunities : t.portal.opportunitiesAvailable(count),
                  className: "mb-10"
                }
              ),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: ["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k)) }) : investments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-24 gap-5 text-center",
                  "data-ocid": "empty-state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-2xl flex items-center justify-center",
                        style: {
                          background: "oklch(0.12 0.003 60)",
                          border: "1px solid oklch(0.675 0.115 62 / 0.15)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-8 h-8 text-muted-foreground" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground", children: t.portal.noOpportunitiesYet }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm font-body", children: t.portal.noOpportunitiesDesc })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Link,
                      {
                        to: "/portal/admin",
                        className: "btn-gold flex items-center gap-2",
                        "data-ocid": "admin-link",
                        children: [
                          t.portal.goToAdmin,
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                        ]
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
                  "data-ocid": "projects-grid",
                  children: investments.map((inv, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": `investment-card.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    InvestmentCard,
                    {
                      inv,
                      t,
                      formatCurrency
                    }
                  ) }, inv.id))
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "footer",
          {
            className: "border-t mt-8",
            style: {
              background: "oklch(0.09 0.002 60 / 0.6)",
              borderColor: "oklch(0.675 0.115 62 / 0.10)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-display", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(VCMono, { className: "w-5 h-5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-semibold uppercase tracking-widest",
                    style: { color: "oklch(0.675 0.115 62 / 0.7)" },
                    children: "Victorium Capital"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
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
            ] })
          }
        )
      ]
    }
  );
}
export {
  InvestmentPortalPage
};
