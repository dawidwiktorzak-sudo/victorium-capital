import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import { useProperties } from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import { COLORS } from "../lib/colorConstants";
import type { Property } from "../types";

// ── Types ─────────────────────────────────────────────────────────────────────

type AssetStatus =
  | "Stabilized"
  | "Under Renovation"
  | "Under Construction"
  | "Acquisition Phase";

interface EnrichedAsset extends Property {
  country: string;
  flag: string;
  assetType: string;
  acquisitionDate: string;
  purchasePrice: number;
  currentValuation: number;
  debtBalance: number;
  equityValue: number;
  monthlyGrossIncome: number;
  monthlyExpenses: number;
  monthlyNetIncome: number;
  occupancyPct: number;
  roi: number;
  irr: number;
  investorStatus: AssetStatus;
}

// ── Mock enrichment ───────────────────────────────────────────────────────────

const MOCK_DATA: Array<{
  country: string;
  flag: string;
  assetType: string;
  acquisitionDate: string;
  purchasePrice: number;
  currentValuation: number;
  debtBalance: number;
  occupancyPct: number;
  roi: number;
  irr: number;
  investorStatus: AssetStatus;
}> = [
  {
    country: "Iceland",
    flag: "🇮🇸",
    assetType: "Residential",
    acquisitionDate: "Mar 2021",
    purchasePrice: 420_000,
    currentValuation: 565_000,
    debtBalance: 248_000,
    occupancyPct: 100,
    roi: 12.4,
    irr: 14.8,
    investorStatus: "Stabilized",
  },
  {
    country: "Panama",
    flag: "🇵🇦",
    assetType: "Commercial",
    acquisitionDate: "Jul 2022",
    purchasePrice: 780_000,
    currentValuation: 910_000,
    debtBalance: 520_000,
    occupancyPct: 92,
    roi: 9.6,
    irr: 11.2,
    investorStatus: "Stabilized",
  },
  {
    country: "Portugal",
    flag: "🇵🇹",
    assetType: "Mixed-Use",
    acquisitionDate: "Jan 2023",
    purchasePrice: 650_000,
    currentValuation: 720_000,
    debtBalance: 410_000,
    occupancyPct: 78,
    roi: 7.2,
    irr: 9.5,
    investorStatus: "Under Renovation",
  },
  {
    country: "Iceland",
    flag: "🇮🇸",
    assetType: "Residential",
    acquisitionDate: "Sep 2020",
    purchasePrice: 310_000,
    currentValuation: 445_000,
    debtBalance: 180_000,
    occupancyPct: 100,
    roi: 15.1,
    irr: 17.3,
    investorStatus: "Stabilized",
  },
  {
    country: "Panama",
    flag: "🇵🇦",
    assetType: "Commercial",
    acquisitionDate: "Nov 2023",
    purchasePrice: 1_200_000,
    currentValuation: 1_240_000,
    debtBalance: 850_000,
    occupancyPct: 0,
    roi: 0,
    irr: 0,
    investorStatus: "Under Construction",
  },
  {
    country: "Portugal",
    flag: "🇵🇹",
    assetType: "Residential",
    acquisitionDate: "Feb 2024",
    purchasePrice: 520_000,
    currentValuation: 530_000,
    debtBalance: 370_000,
    occupancyPct: 0,
    roi: 0,
    irr: 0,
    investorStatus: "Acquisition Phase",
  },
];

function enrichProperty(property: Property, index: number): EnrichedAsset {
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
    equityValue: mock.currentValuation - mock.debtBalance,
  };
}

// ── Country Portfolio Summary ──────────────────────────────────────────────────

const COUNTRY_MODULES: Array<{
  id: string;
  country: string;
  flag: string;
  link: string;
  totalValue: string;
  status: string;
  classification: string;
  statusColor: string;
  statusBg: string;
  statusBorder: string;
}> = [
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
    statusBorder: "oklch(0.62 0.18 145 / 0.3)",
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
    statusBorder: "oklch(0.55 0.15 250 / 0.3)",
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
    statusBorder: "oklch(0.68 0.17 70 / 0.3)",
  },
];

function CountryModuleCard({
  module,
}: {
  module: (typeof COUNTRY_MODULES)[number];
}) {
  return (
    <Link
      to={module.link as "/portfolio/iceland"}
      className="block glass-card p-5 transition-smooth hover:scale-[1.01] group focus-visible:outline-2 focus-visible:outline-primary/60 focus-visible:outline-offset-2 rounded-xl"
      data-ocid={`assets.country.${module.id}`}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-2xl flex-shrink-0">{module.flag}</span>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-base text-foreground leading-tight truncate">
              {module.country}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">
              {module.classification}
            </p>
          </div>
        </div>
        <span
          className="shrink-0 text-[10px] font-display font-bold uppercase px-2.5 py-1 rounded-full leading-none whitespace-nowrap"
          style={{
            background: module.statusBg,
            color: module.statusColor,
            border: `1px solid ${module.statusBorder}`,
          }}
        >
          {module.status}
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] font-display uppercase tracking-widest text-muted-foreground mb-0.5">
            Total Value
          </p>
          <p className="font-mono font-bold text-xl text-gold tabular-nums">
            {module.totalValue}
          </p>
        </div>
        <span className="text-xs font-display font-semibold text-gold group-hover:underline flex items-center gap-1">
          View Details →
        </span>
      </div>
    </Link>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  AssetStatus,
  { color: string; bg: string; border: string }
> = {
  Stabilized: {
    color: COLORS.positive,
    bg: COLORS.positiveSubtle,
    border: "oklch(0.62 0.18 145 / 0.3)",
  },
  "Under Renovation": {
    color: COLORS.warning,
    bg: COLORS.warningSubtle,
    border: "oklch(0.68 0.17 70 / 0.3)",
  },
  "Under Construction": {
    color: COLORS.neutral,
    bg: COLORS.neutralSubtle,
    border: "oklch(0.55 0.15 250 / 0.3)",
  },
  "Acquisition Phase": {
    color: COLORS.gold,
    bg: COLORS.goldSubtle,
    border: COLORS.goldBorder,
  },
};

function pct(n: number): string {
  return `${n.toFixed(1)}%`;
}

function getStatusLabel(
  status: AssetStatus,
  t: ReturnType<typeof useLocale>["t"],
): string {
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

// ── Sub-components ────────────────────────────────────────────────────────────

function SummaryKpi({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div className="glass-card stats-strip">
      <p className="stats-strip-label">{label}</p>
      <p
        className={
          accent
            ? "stats-strip-value"
            : "stats-strip-value stats-strip-value--white"
        }
        style={{ fontSize: "1.5rem" }}
      >
        {value}
      </p>
      {sub && <p className="text-[11px] text-muted-foreground">{sub}</p>}
    </div>
  );
}

function MetricRow({
  label,
  value,
  gold,
}: {
  label: string;
  value: string;
  gold?: boolean;
}) {
  return (
    <div className="flex justify-between items-baseline gap-2 min-w-0">
      <span className="text-[10px] uppercase tracking-wide truncate text-muted-foreground">
        {label}
      </span>
      <span
        className="font-mono text-xs font-semibold tabular-nums shrink-0"
        style={{ color: gold ? COLORS.gold : undefined }}
      >
        {value}
      </span>
    </div>
  );
}

function OccupancyBar({ pct: occupancyPct }: { pct: number }) {
  const isActive = occupancyPct > 0;
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-[9px] uppercase tracking-widest text-muted-foreground">
          Occupancy
        </span>
        <span
          className="font-mono text-[10px] font-bold tabular-nums"
          style={{ color: isActive ? COLORS.gold : undefined }}
        >
          {isActive ? `${occupancyPct}%` : "—"}
        </span>
      </div>
      <div className="progress-gold">
        <div
          className="progress-gold-fill"
          style={{ width: isActive ? `${occupancyPct}%` : "0%" }}
        />
      </div>
    </div>
  );
}

function AssetCard({
  asset,
  index,
  t,
  formatCurrency,
}: {
  asset: EnrichedAsset;
  index: number;
  t: ReturnType<typeof useLocale>["t"];
  formatCurrency: (n: number) => string;
}) {
  const status = STATUS_CONFIG[asset.investorStatus];
  const fmtCompact = (n: number) => formatCurrency(n);

  return (
    <div
      data-ocid={`assets.card.${index + 1}`}
      className="glass-card flex flex-col overflow-hidden"
      style={{ borderTop: "2px solid oklch(0.675 0.115 62 / 0.4)" }}
    >
      <div className="p-5 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-bold text-sm leading-tight truncate uppercase tracking-wide text-foreground">
              {asset.name}
            </h3>
            <p className="text-xs mt-0.5 truncate text-muted-foreground">
              {asset.flag} {asset.country} · {asset.assetType}
            </p>
          </div>
          <span
            className="shrink-0 text-[9px] font-display font-bold uppercase px-2 py-1 rounded-full leading-none whitespace-nowrap"
            style={{
              background: status.bg,
              color: status.color,
              border: `1px solid ${status.border}`,
            }}
            data-ocid={`assets.status_badge.${index + 1}`}
          >
            {getStatusLabel(asset.investorStatus, t)}
          </span>
        </div>

        {/* Valuation strip */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground">
              {t.assets.valuation}
            </p>
            <p className="font-mono font-bold text-lg kpi-number tabular-nums text-gold">
              {fmtCompact(asset.currentValuation)}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {t.assets.purchased} {asset.acquisitionDate}
            </p>
          </div>
          <div>
            <p className="text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground">
              {t.assets.equityValue}
            </p>
            <p className="font-mono font-bold text-lg kpi-number tabular-nums text-foreground">
              {fmtCompact(asset.equityValue)}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {t.assets.debt}: {fmtCompact(asset.debtBalance)}
            </p>
          </div>
        </div>

        {/* Metrics panel */}
        <div
          className="rounded-lg p-3 flex flex-col gap-1.5"
          style={{
            background: COLORS.bgInner,
            border: `1px solid ${COLORS.goldBorder}`,
          }}
        >
          <MetricRow
            label={t.assets.purchasePrice}
            value={fmtCompact(asset.purchasePrice)}
          />
          <MetricRow
            label={t.assets.monthlyGross}
            value={formatCurrency(asset.monthlyGrossIncome)}
          />
          <MetricRow
            label={t.assets.monthlyNet}
            value={formatCurrency(asset.monthlyNetIncome)}
            gold
          />
        </div>

        {/* Occupancy progress bar */}
        <OccupancyBar pct={asset.occupancyPct} />

        {/* ROI / IRR */}
        <div className="grid grid-cols-2 gap-2">
          <div
            className="rounded-lg p-2.5 text-center"
            style={{
              background: COLORS.goldSubtle,
              border: `1px solid ${COLORS.goldBorder}`,
            }}
          >
            <p className="text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground">
              ROI
            </p>
            <p
              className="font-mono font-bold text-base kpi-number tabular-nums"
              style={{
                color: asset.roi > 0 ? COLORS.gold : undefined,
              }}
            >
              {asset.roi > 0 ? pct(asset.roi) : "—"}
            </p>
          </div>
          <div
            className="rounded-lg p-2.5 text-center"
            style={{
              background: COLORS.goldSubtle,
              border: `1px solid ${COLORS.goldBorder}`,
            }}
          >
            <p className="text-[9px] uppercase tracking-widest mb-0.5 text-muted-foreground">
              IRR
            </p>
            <p
              className="font-mono font-bold text-base kpi-number tabular-nums"
              style={{
                color: asset.irr > 0 ? COLORS.gold : undefined,
              }}
            >
              {asset.irr > 0 ? pct(asset.irr) : "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export function AssetsPage() {
  const { data: properties, isLoading } = useProperties();
  const { t, formatCurrency } = useLocale();

  const STATUS_FILTERS: Array<{ key: AssetStatus | "All"; label: string }> = [
    { key: "All", label: t.assets.filterAll },
    { key: "Stabilized", label: t.status.stabilized },
    { key: "Under Renovation", label: t.status.underRenovation },
    { key: "Under Construction", label: t.status.underConstruction },
    { key: "Acquisition Phase", label: t.status.acquisitionPhase },
  ];

  const [activeStatus, setActiveStatus] = useState<AssetStatus | "All">("All");
  const [search, setSearch] = useState("");

  const enriched: EnrichedAsset[] = useMemo(() => {
    if (!properties) return [];
    return properties.map((p, i) => enrichProperty(p, i));
  }, [properties]);

  const totalProperties = enriched.length;
  const totalPortfolioValue = enriched.reduce(
    (s, a) => s + a.currentValuation,
    0,
  );
  const avgOccupancy =
    enriched.length > 0
      ? enriched.reduce((s, a) => s + a.occupancyPct, 0) / enriched.length
      : 0;
  const stabilizedCount = enriched.filter(
    (a) => a.investorStatus === "Stabilized",
  ).length;

  const filtered = useMemo(() => {
    return enriched.filter((a) => {
      const matchesStatus =
        activeStatus === "All" || a.investorStatus === activeStatus;
      const matchesSearch =
        search.trim() === "" ||
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.country.toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [enriched, activeStatus, search]);

  return (
    <PageWrapper data-ocid="assets.page">
      <SectionHeader
        title={t.assets.title}
        subtitle={t.assets.subtitle}
        actions={<span className="badge-gold">{t.assets.readOnlyBadge}</span>}
      />

      {/* ── Country Portfolio Summary ── */}
      <section data-ocid="assets.country_summary">
        <SectionHeader title="Country Portfolio Summary" className="mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {COUNTRY_MODULES.map((mod) => (
            <CountryModuleCard key={mod.id} module={mod} />
          ))}
        </div>
      </section>

      {/* Summary KPIs */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
        data-ocid="assets.kpis"
      >
        <SummaryKpi
          label={t.assets.totalProperties}
          value={totalProperties.toString()}
          sub={t.assets.activeAssets}
        />
        <SummaryKpi
          label={t.assets.portfolioValue}
          value={formatCurrency(totalPortfolioValue)}
          sub={t.assets.combinedValuation}
          accent
        />
        <SummaryKpi
          label={t.assets.avgOccupancy}
          value={pct(avgOccupancy)}
          sub={t.assets.acrossPortfolio}
        />
        <SummaryKpi
          label={t.assets.stabilizedAssets}
          value={stabilizedCount.toString()}
          sub={t.assets.of(totalProperties)}
        />
      </div>

      {/* Filter bar */}
      <div
        className="flex flex-col sm:flex-row gap-3"
        data-ocid="assets.filters"
      >
        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            role="img"
          >
            <title>Search</title>
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
          <input
            data-ocid="assets.search_input"
            type="text"
            placeholder={t.assets.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 text-xs rounded-lg outline-none transition-smooth bg-card border border-border/40 text-foreground placeholder:text-muted-foreground focus:border-primary/60"
          />
        </div>

        {/* Status filter buttons */}
        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map(({ key, label }) => {
            const active = activeStatus === key;
            return (
              <button
                type="button"
                key={key}
                data-ocid={`assets.filter.${key.toLowerCase().replace(/ /g, "_")}`}
                onClick={() => setActiveStatus(key as AssetStatus | "All")}
                className="btn-gold"
                style={
                  active
                    ? {
                        background: COLORS.goldSubtle,
                        borderColor: COLORS.gold,
                        padding: "0.375rem 0.875rem",
                        fontSize: "0.6875rem",
                      }
                    : {
                        padding: "0.375rem 0.875rem",
                        fontSize: "0.6875rem",
                        borderColor: "oklch(0.675 0.115 62 / 0.3)",
                      }
                }
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading skeletons */}
      {isLoading && (
        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="assets.loading_state"
        >
          {[1, 2, 3, 4, 5, 6].map((k) => (
            <div
              key={k}
              className="glass-card h-80 animate-pulse"
              style={{ borderTop: "2px solid oklch(0.675 0.115 62 / 0.15)" }}
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && enriched.length === 0 && (
        <div
          className="glass-card p-16 text-center"
          data-ocid="assets.empty_state"
        >
          <div
            className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{
              background: COLORS.goldSubtle,
              border: `1px solid ${COLORS.goldBorder}`,
            }}
          >
            <svg
              className="w-6 h-6 text-gold"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-label="No assets"
              role="img"
            >
              <title>No assets</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
              />
            </svg>
          </div>
          <p className="font-display font-bold text-base mb-1 text-foreground">
            {t.common.noAssetsFound}
          </p>
          <p className="text-sm text-muted-foreground">
            {t.common.noAssetsDesc}
          </p>
        </div>
      )}

      {/* No results after filter */}
      {!isLoading && enriched.length > 0 && filtered.length === 0 && (
        <div
          className="glass-card p-10 text-center"
          data-ocid="assets.no_results"
        >
          <p className="font-display font-semibold text-sm mb-1 text-foreground">
            {t.common.noAssetsMatch}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveStatus("All");
            }}
            className="btn-gold mt-2"
            style={{ padding: "0.375rem 1rem", fontSize: "0.6875rem" }}
          >
            {t.common.clearFilters}
          </button>
        </div>
      )}

      {/* Asset grid */}
      {!isLoading && filtered.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {t.common.showing(filtered.length, enriched.length)}
            </p>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
            data-ocid="assets.list"
          >
            {filtered.map((asset, i) => (
              <AssetCard
                key={asset.id.toString()}
                asset={asset}
                index={i}
                t={t}
                formatCurrency={formatCurrency}
              />
            ))}
          </div>
        </>
      )}
    </PageWrapper>
  );
}
