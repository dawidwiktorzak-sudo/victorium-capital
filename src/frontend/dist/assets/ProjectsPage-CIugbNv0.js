import { aB as usePipelineProjects, u as useLocale, r as reactExports, C as COLORS, j as jsxRuntimeExports } from "./index-D0QawFnN.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
const GOLD = COLORS.gold;
const STAGE_COLORS = {
  UnderAcquisition: {
    color: COLORS.neutral,
    bg: COLORS.neutralSubtle,
    border: "oklch(0.55 0.15 250 / 0.30)"
  },
  ActiveRenovation: {
    color: COLORS.warning,
    bg: COLORS.warningSubtle,
    border: "oklch(0.68 0.17 70 / 0.30)"
  },
  UnderConstruction: {
    color: "oklch(0.74 0.18 38)",
    bg: "oklch(0.74 0.18 38 / 0.10)",
    border: "oklch(0.74 0.18 38 / 0.30)"
  },
  Stabilized: {
    color: GOLD,
    bg: COLORS.goldSubtle,
    border: COLORS.goldBorder
  },
  ExitCandidate: {
    color: COLORS.positive,
    bg: COLORS.positiveSubtle,
    border: "oklch(0.62 0.18 145 / 0.30)"
  },
  PlannedPipeline: {
    color: COLORS.secondary,
    bg: "oklch(0.55 0 0 / 0.10)",
    border: "oklch(0.55 0 0 / 0.25)"
  }
};
function useStageConfig(t) {
  return reactExports.useMemo(
    () => ({
      UnderAcquisition: {
        ...STAGE_COLORS.UnderAcquisition,
        label: t.projects.underAcquisition
      },
      ActiveRenovation: {
        ...STAGE_COLORS.ActiveRenovation,
        label: t.projects.activeRenovation
      },
      UnderConstruction: {
        ...STAGE_COLORS.UnderConstruction,
        label: t.projects.underConstruction
      },
      Stabilized: {
        ...STAGE_COLORS.Stabilized,
        label: t.projects.stabilized
      },
      ExitCandidate: {
        ...STAGE_COLORS.ExitCandidate,
        label: t.projects.exitCandidate
      },
      PlannedPipeline: {
        ...STAGE_COLORS.PlannedPipeline,
        label: t.projects.plannedPipeline
      }
    }),
    [t]
  );
}
function StageSummaryCard({
  stage,
  projects,
  isActive,
  onClick,
  stageConfig,
  formatCurrency,
  totalCapitalLabel
}) {
  const cfg = stageConfig[stage];
  const totalCapital = projects.reduce((s, p) => s + p.capitalRequired, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `projects.stage_filter.${stage.toLowerCase()}`,
      className: "text-left rounded-xl p-4 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-w-0",
      style: {
        background: isActive ? cfg.bg : "oklch(var(--card) / 0.6)",
        border: `1px solid ${isActive ? cfg.border : "oklch(var(--border) / 0.2)"}`,
        borderTop: isActive ? `2px solid ${cfg.color}` : "2px solid oklch(var(--border) / 0.2)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-[10px] font-display font-bold uppercase tracking-widest truncate",
              style: { color: isActive ? cfg.color : void 0 },
              children: isActive ? cfg.label : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: cfg.label })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-xs font-mono font-black tabular-nums ml-2 shrink-0 px-1.5 py-0.5 rounded-md",
              style: {
                color: isActive ? cfg.color : void 0,
                background: isActive ? cfg.bg : "oklch(var(--muted) / 0.5)"
              },
              children: projects.length
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-mono font-bold text-sm tabular-nums",
            style: { color: isActive ? cfg.color : void 0 },
            children: isActive ? formatCurrency(totalCapital) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatCurrency(totalCapital) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: totalCapitalLabel })
      ]
    }
  );
}
function ProjectCard({
  project,
  index,
  stageConfig,
  formatCurrency,
  labels
}) {
  const cfg = stageConfig[project.stage] ?? stageConfig.PlannedPipeline;
  const progress = Math.min(Number(project.currentProgress), 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "glass-card flex flex-col overflow-hidden",
      style: { borderTop: `2px solid ${cfg.color}` },
      "data-ocid": `projects.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm leading-tight truncate uppercase tracking-wide text-foreground", children: project.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "inline-block w-1.5 h-1.5 rounded-full shrink-0",
                  style: { background: cfg.color }
                }
              ),
              project.location
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "shrink-0 text-[9px] font-display font-black uppercase px-2 py-1 rounded-full tracking-wider whitespace-nowrap",
              style: {
                background: cfg.bg,
                color: cfg.color,
                border: `1px solid ${cfg.border}`
              },
              children: cfg.label
            }
          )
        ] }),
        project.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed line-clamp-2", children: project.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 rounded-lg p-3 bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest text-muted-foreground mb-0.5", children: labels.expRoi }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "font-mono font-black text-lg tabular-nums leading-none",
                style: { color: GOLD },
                children: [
                  project.expectedROI.toFixed(1),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold", children: "%" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center",
              style: {
                borderLeft: "1px solid oklch(var(--border) / 0.15)",
                borderRight: "1px solid oklch(var(--border) / 0.15)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest text-muted-foreground mb-0.5", children: labels.capital }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-xs tabular-nums leading-none mt-1 text-foreground", children: formatCurrency(project.capitalRequired) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest text-muted-foreground mb-0.5", children: labels.completion }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xs leading-none mt-1 text-foreground", children: project.expectedCompletion })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest text-muted-foreground", children: labels.progress }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "p",
              {
                className: "text-[10px] font-mono font-black tabular-nums",
                style: {
                  color: progress >= 80 ? COLORS.positive : GOLD
                },
                children: [
                  progress,
                  "%"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold", style: { height: "4px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "progress-gold-fill",
              style: {
                width: `${progress}%`,
                background: progress >= 80 ? COLORS.positive : cfg.color
              }
            }
          ) })
        ] })
      ] })
    }
  );
}
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-40 rounded animate-pulse bg-muted/50" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-28 rounded animate-pulse bg-muted/40" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-24 rounded-full animate-pulse bg-muted/40" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-full rounded-lg animate-pulse bg-muted/30" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-full rounded animate-pulse bg-muted/40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-full rounded-full animate-pulse bg-muted/40" })
    ] })
  ] }) });
}
function ProjectsPage() {
  var _a;
  const { data: projects, isLoading } = usePipelineProjects();
  const { t, formatCurrency } = useLocale();
  const stageConfig = useStageConfig(t);
  const STAGES = [
    { key: "All", label: t.projects.allStages },
    { key: "UnderAcquisition", label: t.projects.underAcquisition },
    { key: "ActiveRenovation", label: t.projects.activeRenovation },
    { key: "UnderConstruction", label: t.projects.underConstruction },
    { key: "Stabilized", label: t.projects.stabilized },
    { key: "ExitCandidate", label: t.projects.exitCandidates },
    { key: "PlannedPipeline", label: t.projects.plannedPipeline }
  ];
  const [activeStage, setActiveStage] = reactExports.useState("All");
  const [sortKey, setSortKey] = reactExports.useState("roi");
  const SORT_OPTIONS = [
    { key: "roi", label: t.projects.expectedROI },
    { key: "capital", label: t.projects.capitalRequired },
    { key: "progress", label: t.projects.sortProgress },
    { key: "completion", label: t.projects.sortCompletion }
  ];
  const stageStats = reactExports.useMemo(() => {
    const all = projects ?? [];
    return Object.fromEntries(
      Object.keys(STAGE_COLORS).map((s) => [
        s,
        all.filter((p) => p.stage === s)
      ])
    );
  }, [projects]);
  const visibleProjects = reactExports.useMemo(() => {
    const all = projects ?? [];
    const filtered = activeStage === "All" ? all : all.filter((p) => p.stage === activeStage);
    return [...filtered].sort((a, b) => {
      switch (sortKey) {
        case "roi":
          return b.expectedROI - a.expectedROI;
        case "capital":
          return b.capitalRequired - a.capitalRequired;
        case "progress":
          return Number(b.currentProgress) - Number(a.currentProgress);
        case "completion":
          return a.expectedCompletion.localeCompare(b.expectedCompletion);
      }
    });
  }, [projects, activeStage, sortKey]);
  const totalCapital = (projects ?? []).reduce(
    (s, p) => s + p.capitalRequired,
    0
  );
  const weightedROI = reactExports.useMemo(() => {
    const all = projects ?? [];
    if (!all.length) return 0;
    const totalCap = all.reduce((s, p) => s + (p.capitalRequired || 1), 0);
    return all.reduce((s, p) => s + p.expectedROI * (p.capitalRequired || 1), 0) / totalCap;
  }, [projects]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "projects.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: t.projects.title, subtitle: t.projects.subtitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
        "data-ocid": "projects.stage_overview",
        children: Object.keys(STAGE_COLORS).map((stage) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          StageSummaryCard,
          {
            stage,
            projects: isLoading ? [] : stageStats[stage] ?? [],
            isActive: activeStage === stage,
            onClick: () => setActiveStage((prev) => prev === stage ? "All" : stage),
            stageConfig,
            formatCurrency,
            totalCapitalLabel: t.projects.totalCapital
          },
          stage
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap items-center gap-3 py-3 px-4 rounded-xl bg-card border border-border/20",
        "data-ocid": "projects.filter_bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 flex-wrap flex-1 min-w-0", children: STAGES.map(({ key, label }) => {
            var _a2;
            const isActive = activeStage === key;
            const cfg = key !== "All" ? STAGE_COLORS[key] : null;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setActiveStage(key),
                "data-ocid": `projects.filter.${key.toLowerCase()}`,
                className: "btn-gold",
                style: isActive ? {
                  background: cfg ? cfg.bg : "oklch(0.675 0.115 62 / 0.15)",
                  borderColor: cfg ? cfg.color : GOLD,
                  color: cfg ? cfg.color : GOLD,
                  padding: "0.3125rem 0.75rem",
                  fontSize: "0.6875rem"
                } : {
                  padding: "0.3125rem 0.75rem",
                  fontSize: "0.6875rem"
                },
                children: [
                  label,
                  key !== "All" && projects && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 opacity-60", children: [
                    "(",
                    ((_a2 = stageStats[key]) == null ? void 0 : _a2.length) ?? 0,
                    ")"
                  ] })
                ]
              },
              key
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-widest text-muted-foreground", children: t.projects.sort }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                value: sortKey,
                onChange: (e) => setSortKey(e.target.value),
                "data-ocid": "projects.sort_select",
                className: "btn-gold focus:outline-none cursor-pointer appearance-none",
                style: {
                  padding: "0.3125rem 0.75rem",
                  fontSize: "0.6875rem"
                },
                children: SORT_OPTIONS.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: key, children: label }, key))
              }
            )
          ] })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",
        "data-ocid": "projects.loading_state",
        children: [1, 2, 3, 4, 5, 6].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, k))
      }
    ),
    !isLoading && visibleProjects.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card p-16 text-center",
        "data-ocid": "projects.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center",
              style: {
                background: COLORS.goldSubtle,
                border: `1px solid ${COLORS.goldBorder}`
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  className: "text-gold",
                  role: "img",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "9 22 9 12 15 12 15 22" })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold mb-1 text-foreground", children: activeStage === "All" ? t.projects.noProjectsYet : t.projects.noProjectsInStage(
            ((_a = stageConfig[activeStage]) == null ? void 0 : _a.label) ?? activeStage
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t.projects.projectsWillAppear })
        ]
      }
    ),
    !isLoading && visibleProjects.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",
        "data-ocid": "projects.list",
        children: visibleProjects.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProjectCard,
          {
            project: p,
            index: i,
            stageConfig,
            formatCurrency,
            labels: {
              expRoi: t.projects.expRoi,
              capital: t.projects.capital,
              completion: t.projects.completion,
              progress: t.projects.progress
            }
          },
          p.id.toString()
        ))
      }
    ),
    !isLoading && (projects ?? []).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "glass-card p-5",
        style: { borderTop: "2px solid oklch(0.675 0.115 62 / 0.35)" },
        "data-ocid": "projects.summary_footer",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 divide-x divide-border/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 text-center first:pl-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mb-1", children: t.projects.totalProjects }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-black text-2xl tabular-nums text-gold", children: (projects ?? []).length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mb-1", children: t.projects.totalCapitalPipeline }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-black text-2xl tabular-nums text-foreground", children: formatCurrency(totalCapital) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 text-center last:pr-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-widest text-muted-foreground mb-1", children: t.projects.weightedAvgRoi }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-black text-2xl tabular-nums text-gold", children: [
              weightedROI.toFixed(1),
              "%"
            ] })
          ] })
        ] })
      }
    )
  ] });
}
export {
  ProjectsPage
};
