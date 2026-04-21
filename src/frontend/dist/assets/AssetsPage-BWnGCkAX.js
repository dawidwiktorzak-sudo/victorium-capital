import { l as useProperties, u as useLocale, r as reactExports, j as jsxRuntimeExports, C as COLORS, L as Link } from "./index-D0QawFnN.js";
import { P as PageWrapper } from "./PageWrapper-1aJ4HmEs.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
const MOCK_DATA = [
  {
    country: "Iceland",
    flag: "🇮🇸",
    assetType: "Residential",
    acquisitionDate: "Mar 2021",
    purchasePrice: 42e4,
    currentValuation: 565e3,
    debtBalance: 248e3,
    occupancyPct: 100,
    roi: 12.4,
    irr: 14.8,
    investorStatus: "Stabilized"
  },
  {
    country: "Panama",
    flag: "🇵🇦",
    assetType: "Commercial",
    acquisitionDate: "Jul 2022",
    purchasePrice: 78e4,
    currentValuation: 91e4,
    debtBalance: 52e4,
    occupancyPct: 92,
    roi: 9.6,
    irr: 11.2,
    investorStatus: "Stabilized"
  },
  {
    country: "Portugal",
    flag: "🇵🇹",
    assetType: "Mixed-Use",
    acquisitionDate: "Jan 2023",
    purchasePrice: 65e4,
    currentValuation: 72e4,
    debtBalance: 41e4,
    occupancyPct: 78,
    roi: 7.2,
    irr: 9.5,
    investorStatus: "Under Renovation"
  },
  {
    country: "Iceland",
    flag: "🇮🇸",
    assetType: "Residential",
    acquisitionDate: "Sep 2020",
    purchasePrice: 31e4,
    currentValuation: 445e3,
    debtBalance: 18e4,
    occupancyPct: 100,
    roi: 15.1,
    irr: 17.3,
    investorStatus: "Stabilized"
  },
  {
    country: "Panama",
    flag: "🇵🇦",
    assetType: "Commercial",
    acquisitionDate: "Nov 2023",
    purchasePrice: 12e5,
    currentValuation: 124e4,
    debtBalance: 85e4,
    occupancyPct: 0,
    roi: 0,
    irr: 0,
    investorStatus: "Under Construction"
  },
  {
    country: "Portugal",
    flag: "🇵🇹",
    assetType: "Residential",
    acquisitionDate: "Feb 2024",
    purchasePrice: 52e4,
    currentValuation: 53e4,
    debtBalance: 37e4,
    occupancyPct: 0,
    roi: 0,
    irr: 0,
    investorStatus: "Acquisition Phase"
  }
];
function enrichProperty(property, index) {
  const mock = MOCK_DATA[index % MOCK_DATA.length];
  const monthlyGrossIncome = Number(property.monthlyRent);
  const monthlyExpenses = Math.round(monthlyGrossIncome * 0.32);
  const monthlyNetIncome = monthlyGrossIncome - monthlyExpenses;
  return {
    ...property,
    ...mock,
    monthlyGrossIncome,
    monthlyExpenses,
    monthlyNetIncome,
    equityValue: mock.currentValuation - mock.debtBalance
  };
}
const COUNTRY_MODULES = [
  {
    id: "iceland",
    country: "Iceland",
    flag: "🇮🇸",
    link: "/portfolio/iceland",
    totalValue: "$1,010,000",
    status: "Stabilized",
    classification: "Stability Asset · ISK",
    statusColor: COLORS.positive,
    statusBg: COLORS.positiveSubtle,
    statusBorder: "oklch(0.62 0.18 145 / 0.3)"
  },
  {
    id: "panama",
    country: "Panama",
    flag: "🇵🇦",
    link: "/portfolio/panama",
    totalValue: "$2,150,000",
    status: "Under Construction",
    classification: "Growth + USD Hedge · USD",
    statusColor: COLORS.neutral,
    statusBg: COLORS.neutralSubtle,
    statusBorder: "oklch(0.55 0.15 250 / 0.3)"
  },
  {
    id: "madeira",
    country: "Madeira / Portugal",
    flag: "🇵🇹",
    link: "/portfolio/madeira",
    totalValue: "$1,250,000",
    status: "Under Renovation",
    classification: "Lifestyle + STR Cashflow · EUR",
    statusColor: COLORS.warning,
    statusBg: COLORS.warningSubtle,
    statusBorder: "oklch(0.68 0.17 70 / 0.3)"
  }
];
function CountryModuleCard({
  module
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: module.link,
      className: "block glass-card p-5 transition-smooth hover:scale-[1.01] group focus-visible:outline-2 focus-visible:outline-primary/60 focus-visible:outline-offset-2 rounded-xl",
      "data-ocid": `assets.country.${module.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl flex-shrink-0", children: module.flag }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground leading-tight truncate", children: module.country }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: module.classification })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "shrink-0 text-[10px] font-display font-bold uppercase px-2.5 py-1 rounded-full leading-none whitespace-nowrap",
              style: {
                background: module.statusBg,
                color: module.statusColor,
                border: `1px solid ${module.statusBorder}`
              },
              children: module.status
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-0.5", children: "Total Value" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-xl text-gold tabular-nums", children: module.totalValue })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-gold group-hover:underline flex items-center gap-1", children: "View Details →" })
        ] })
      ]
    }
  );
}
const STATUS_CONFIG = {
  Stabilized: {
    color: COLORS.positive,
    bg: COLORS.positiveSubtle,
    border: "oklch(0.62 0.18 145 / 0.3)"
  },
  "Under Renovation": {
    color: COLORS.warning,
    bg: COLORS.warningSubtle,
    border: "oklch(0.68 0.17 70 / 0.3)"
  },
  "Under Construction": {
    color: COLORS.neutral,
    bg: COLORS.neutralSubtle,
    border: "oklch(0.55 0.15 250 / 0.3)"
  },
  "Acquisition Phase": {
    color: COLORS.gold,
    bg: COLORS.goldSubtle,
    border: COLORS.goldBorder
  }
};
function pct(n) {
  return `${n.toFixed(1)}%`;
}
function getStatusLabel(status, t) {
  switch (status) {
    case "Stabilized":
      return t.status.stabilized;
    case "Under Renovation":
      return t.status.underRenovation;
    case "Under Construction":
      return t.status.underConstruction;
    case "Acquisition Phase":
      return t.status.acquisitionPhase;
  }
}
function SummaryKpi({
  label,
  value,
  sub,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card stats-strip", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "stats-strip-label", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: accent ? "stats-strip-value" : "stats-strip-value stats-strip-value--white",
        style: { fontSize: "1.5rem" },
        children: value
      }
    ),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: sub })
  ] });
}
function MetricRow({
  label,
  value,
  gold
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-baseline gap-2 min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] uppercase tracking-wide truncate text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "font-mono text-xs font-semibold tabular-nums shrink-0",
        style: { color: gold ? COLORS.gold : void 0 },
        children: value
      }
    )
  ] });
}
function OccupancyBar({ pct: occupancyPct }) {
  const isActive = occupancyPct > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] uppercase tracking-widest text-muted-foreground", children: "Occupancy" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "font-mono text-[10px] font-bold tabular-nums",
          style: { color: isActive ? COLORS.gold : void 0 },
          children: isActive ? `${occupancyPct}%` : "—"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "progress-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "progress-gold-fill",
        style: { width: isActive ? `${occupancyPct}%` : "0%" }
      }
    ) })
  ] });
}
function AssetCard({
  asset,
  index,
  t,
  formatCurrency
}) {
  const status = STATUS_CONFIG[asset.investorStatus];
  const fmtCompact = (n) => formatCurrency(n);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": `assets.card.${index + 1}`,
      className: "glass-card flex flex-col overflow-hidden",
      style: { borderTop: "2px solid oklch(0.675 0.115 62 / 0.4)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm leading-tight truncate uppercase tracking-wide text-foreground", children: asset.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs mt-0.5 truncate text-muted-foreground", children: [
              asset.flag,
              " ",
              asset.country,
              " · ",
              asset.assetType
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "shrink-0 text-[9px] font-display font-bold uppercase px-2 py-1 rounded-full leading-none whitespace-nowrap",
              style: {
                background: status.bg,
                color: status.color,
                border: `1px solid ${status.border}`
              },
              "data-ocid": `assets.status_badge.${index + 1}`,
              children: getStatusLabel(asset.investorStatus, t)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground", children: t.assets.valuation }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-lg kpi-number tabular-nums text-gold", children: fmtCompact(asset.currentValuation) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
              t.assets.purchased,
              " ",
              asset.acquisitionDate
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground", children: t.assets.equityValue }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-lg kpi-number tabular-nums text-foreground", children: fmtCompact(asset.equityValue) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
              t.assets.debt,
              ": ",
              fmtCompact(asset.debtBalance)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg p-3 flex flex-col gap-1.5",
            style: {
              background: COLORS.bgInner,
              border: `1px solid ${COLORS.goldBorder}`
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MetricRow,
                {
                  label: t.assets.purchasePrice,
                  value: fmtCompact(asset.purchasePrice)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MetricRow,
                {
                  label: t.assets.monthlyGross,
                  value: formatCurrency(asset.monthlyGrossIncome)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MetricRow,
                {
                  label: t.assets.monthlyNet,
                  value: formatCurrency(asset.monthlyNetIncome),
                  gold: true
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OccupancyBar, { pct: asset.occupancyPct }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg p-2.5 text-center",
              style: {
                background: COLORS.goldSubtle,
                border: `1px solid ${COLORS.goldBorder}`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground", children: "ROI" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-mono font-bold text-base kpi-number tabular-nums",
                    style: {
                      color: asset.roi > 0 ? COLORS.gold : void 0
                    },
                    children: asset.roi > 0 ? pct(asset.roi) : "—"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg p-2.5 text-center",
              style: {
                background: COLORS.goldSubtle,
                border: `1px solid ${COLORS.goldBorder}`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground", children: "IRR" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-mono font-bold text-base kpi-number tabular-nums",
                    style: {
                      color: asset.irr > 0 ? COLORS.gold : void 0
                    },
                    children: asset.irr > 0 ? pct(asset.irr) : "—"
                  }
                )
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function AssetsPage() {
  const { data: properties, isLoading } = useProperties();
  const { t, formatCurrency } = useLocale();
  const STATUS_FILTERS = [
    { key: "All", label: t.assets.filterAll },
    { key: "Stabilized", label: t.status.stabilized },
    { key: "Under Renovation", label: t.status.underRenovation },
    { key: "Under Construction", label: t.status.underConstruction },
    { key: "Acquisition Phase", label: t.status.acquisitionPhase }
  ];
  const [activeStatus, setActiveStatus] = reactExports.useState("All");
  const [search, setSearch] = reactExports.useState("");
  const enriched = reactExports.useMemo(() => {
    if (!properties) return [];
    return properties.map((p, i) => enrichProperty(p, i));
  }, [properties]);
  const totalProperties = enriched.length;
  const totalPortfolioValue = enriched.reduce(
    (s, a) => s + a.currentValuation,
    0
  );
  const avgOccupancy = enriched.length > 0 ? enriched.reduce((s, a) => s + a.occupancyPct, 0) / enriched.length : 0;
  const stabilizedCount = enriched.filter(
    (a) => a.investorStatus === "Stabilized"
  ).length;
  const filtered = reactExports.useMemo(() => {
    return enriched.filter((a) => {
      const matchesStatus = activeStatus === "All" || a.investorStatus === activeStatus;
      const matchesSearch = search.trim() === "" || a.name.toLowerCase().includes(search.toLowerCase()) || a.country.toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [enriched, activeStatus, search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { "data-ocid": "assets.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        title: t.assets.title,
        subtitle: t.assets.subtitle,
        actions: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-gold", children: t.assets.readOnlyBadge })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "assets.country_summary", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { title: "Country Portfolio Summary", className: "mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: COUNTRY_MODULES.map((mod) => /* @__PURE__ */ jsxRuntimeExports.jsx(CountryModuleCard, { module: mod }, mod.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
        "data-ocid": "assets.kpis",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryKpi,
            {
              label: t.assets.totalProperties,
              value: totalProperties.toString(),
              sub: t.assets.activeAssets
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryKpi,
            {
              label: t.assets.portfolioValue,
              value: formatCurrency(totalPortfolioValue),
              sub: t.assets.combinedValuation,
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryKpi,
            {
              label: t.assets.avgOccupancy,
              value: pct(avgOccupancy),
              sub: t.assets.acrossPortfolio
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryKpi,
            {
              label: t.assets.stabilizedAssets,
              value: stabilizedCount.toString(),
              sub: t.assets.of(totalProperties)
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col sm:flex-row gap-3",
        "data-ocid": "assets.filters",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "svg",
              {
                className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground",
                viewBox: "0 0 20 20",
                fill: "currentColor",
                "aria-hidden": "true",
                role: "img",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Search" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      fillRule: "evenodd",
                      d: "M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z",
                      clipRule: "evenodd"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                "data-ocid": "assets.search_input",
                type: "text",
                placeholder: t.assets.searchPlaceholder,
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "w-full pl-8 pr-3 py-2 text-xs rounded-lg outline-none transition-smooth bg-card border border-border/40 text-foreground placeholder:text-muted-foreground focus:border-primary/60"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: STATUS_FILTERS.map(({ key, label }) => {
            const active = activeStatus === key;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `assets.filter.${key.toLowerCase().replace(/ /g, "_")}`,
                onClick: () => setActiveStatus(key),
                className: "btn-gold",
                style: active ? {
                  background: COLORS.goldSubtle,
                  borderColor: COLORS.gold,
                  padding: "0.375rem 0.875rem",
                  fontSize: "0.6875rem"
                } : {
                  padding: "0.375rem 0.875rem",
                  fontSize: "0.6875rem",
                  borderColor: "oklch(0.675 0.115 62 / 0.3)"
                },
                children: label
              },
              key
            );
          }) })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
        "data-ocid": "assets.loading_state",
        children: [1, 2, 3, 4, 5, 6].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "glass-card h-80 animate-pulse",
            style: { borderTop: "2px solid oklch(0.675 0.115 62 / 0.15)" }
          },
          k
        ))
      }
    ),
    !isLoading && enriched.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card p-16 text-center",
        "data-ocid": "assets.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center",
              style: {
                background: COLORS.goldSubtle,
                border: `1px solid ${COLORS.goldBorder}`
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  className: "w-6 h-6 text-gold",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: 1.5,
                  "aria-label": "No assets",
                  role: "img",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "No assets" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "path",
                      {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        d: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
                      }
                    )
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base mb-1 text-foreground", children: t.common.noAssetsFound }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t.common.noAssetsDesc })
        ]
      }
    ),
    !isLoading && enriched.length > 0 && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass-card p-10 text-center",
        "data-ocid": "assets.no_results",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm mb-1 text-foreground", children: t.common.noAssetsMatch }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setSearch("");
                setActiveStatus("All");
              },
              className: "btn-gold mt-2",
              style: { padding: "0.375rem 1rem", fontSize: "0.6875rem" },
              children: t.common.clearFilters
            }
          )
        ]
      }
    ),
    !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t.common.showing(filtered.length, enriched.length) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",
          "data-ocid": "assets.list",
          children: filtered.map((asset, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            AssetCard,
            {
              asset,
              index: i,
              t,
              formatCurrency
            },
            asset.id.toString()
          ))
        }
      )
    ] })
  ] });
}
export {
  AssetsPage
};
