import { c as createLucideIcon, aq as useSiteContent, u as useLocale, j as jsxRuntimeExports, T as TrendingUp, au as MessageSquare, S as Skeleton } from "./index-D0QawFnN.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { C as Calendar } from "./calendar-BN4-z8LL.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polygon", { points: "10 8 16 12 10 16 10 8", key: "1cimsy" }]
];
const CirclePlay = createLucideIcon("circle-play", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function FounderSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 w-full", "data-ocid": "founder.loading_state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-14 h-14 rounded-full bg-muted/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24 bg-muted/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32 bg-muted/30" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20 bg-muted/30 ml-auto" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4 bg-muted/40 mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full bg-muted/25" }, k)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-4/5 bg-muted/25" })
      ] })
    ] }),
    [1, 2].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-2xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-4 h-4 rounded bg-muted/40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32 bg-muted/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full bg-muted/25" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-5/6 bg-muted/25" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-4/5 bg-muted/25" })
      ] })
    ] }, k))
  ] });
}
function FounderPage() {
  const { data: siteContent, isLoading } = useSiteContent();
  const { t } = useLocale();
  const ft = t.founder;
  const update = !isLoading && siteContent ? {
    title: siteContent.founderTitle || ft.title,
    body: siteContent.founderBody,
    marketCommentary: siteContent.founderMarketCommentary,
    projectNote: siteContent.founderProjectNote,
    hasVideo: siteContent.founderHasVideo,
    date: siteContent.founderDate || "April 14, 2026"
  } : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "founder.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: ft.title, subtitle: ft.subtitle }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(FounderSkeleton, {}),
    !isLoading && !update && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card rounded-2xl p-16 text-center",
        "data-ocid": "founder.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 bg-primary/10",
              style: { border: "1.5px solid oklch(var(--primary) / 0.20)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-7 h-7 text-gold" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground mb-2", children: ft.noUpdateYet }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mx-auto", children: ft.noUpdateDesc })
        ]
      }
    ),
    !isLoading && update && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 w-full", "data-ocid": "founder.content", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "glass-card rounded-2xl overflow-hidden",
          style: {
            borderTop: "2px solid oklch(var(--primary) / 0.5)"
          },
          "data-ocid": "founder.main_card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-7", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-full flex items-center justify-center font-display font-black text-xl shrink-0 text-gold",
                    style: {
                      background: "oklch(var(--primary) / 0.12)",
                      border: "2px solid oklch(var(--primary) / 0.28)"
                    },
                    children: "D"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground leading-tight", children: "Dawid" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: ft.role }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 mt-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold text-[9px]", children: "Victorium Capital" }) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-[11px] shrink-0 mt-1 text-gold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-medium", children: update.date })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-px mb-6",
                style: {
                  background: "linear-gradient(90deg, oklch(var(--primary) / 0.30), oklch(var(--primary) / 0.05))"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-2xl tracking-tight mb-5 text-gold", children: update.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: update.body.split("\n\n").filter(Boolean).map((paragraph) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm leading-[1.85] text-muted-foreground font-body",
                children: paragraph
              },
              paragraph.slice(0, 40)
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "mt-7 pt-5 flex items-center gap-4",
                style: {
                  borderTop: "1px solid oklch(var(--primary) / 0.12)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-10 h-10 rounded-full flex items-center justify-center font-display font-black text-sm shrink-0 text-gold",
                      style: {
                        background: "oklch(var(--primary) / 0.12)",
                        border: "1px solid oklch(var(--primary) / 0.20)"
                      },
                      children: "D"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-bold text-gold", children: "Dawid" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: ft.managingPartner })
                  ] })
                ]
              }
            )
          ] })
        }
      ),
      update.marketCommentary && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass-card rounded-2xl p-6",
          "data-ocid": "founder.market_commentary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeader,
              {
                title: ft.marketCommentary,
                actions: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    style: {
                      background: "oklch(var(--primary) / 0.10)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-gold" })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm leading-[1.85] text-muted-foreground font-body", children: update.marketCommentary })
          ]
        }
      ),
      update.projectNote && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass-card rounded-2xl p-6",
          "data-ocid": "founder.project_note",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SectionHeader,
              {
                title: ft.projectUpdates,
                actions: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    style: {
                      background: "oklch(var(--primary) / 0.10)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4 text-gold" })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: update.projectNote.split(". ").filter(Boolean).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-start gap-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm leading-[1.75] text-muted-foreground font-body", children: [
                    item.trim(),
                    "."
                  ] })
                ]
              },
              item.slice(0, 40)
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "glass-card rounded-2xl overflow-hidden relative cursor-pointer group",
          style: { minHeight: "200px" },
          "data-ocid": "founder.video_placeholder",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col items-center justify-center gap-5 p-12 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110",
                style: {
                  background: "oklch(var(--primary) / 0.12)",
                  border: "1.5px solid oklch(var(--primary) / 0.28)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlay, { className: "w-8 h-8 text-gold" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground mb-1", children: update.hasVideo ? ft.videoBriefingAvailable : ft.videoBriefingComingSoon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-xs", children: update.hasVideo ? ft.videoReadyDesc : ft.videoComingSoonDesc })
            ] }),
            !update.hasVideo && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold text-[10px]", children: ft.comingNextQuarter })
          ] })
        }
      )
    ] })
  ] });
}
export {
  FounderPage
};
