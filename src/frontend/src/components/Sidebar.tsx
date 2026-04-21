import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Building2,
  ChevronDown,
  ChevronRight,
  DollarSign,
  Edit3,
  FileText,
  Globe,
  LayoutDashboard,
  MessageSquare,
  Settings2,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useIsAdmin } from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import { COLORS } from "../lib/colorConstants";
import { useInvestorModeStore } from "../store/investorModeStore";
import { VCLogo } from "./VCLogo";

/** Nav items hidden in investor mode (operational) */
const OPERATOR_ONLY_ROUTES = ["/revenue", "/tenants", "/properties"];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

interface NavItemDef {
  to: string;
  label: string;
  icon: React.ElementType;
  isPortal?: boolean;
  flag?: string;
  isSubItem?: boolean;
}

interface NavSectionDef {
  label: string;
  items: NavItemDef[];
  operatorOnly?: boolean;
  collapsible?: boolean;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { location } = useRouterState();
  const { t } = useLocale();
  const { data: isAdmin } = useIsAdmin();
  const { isInvestorModePreview } = useInvestorModeStore();
  const [portfolioExpanded, setPortfolioExpanded] = useState(true);

  const showAdminItems = isAdmin && !isInvestorModePreview;

  // Determine active portfolio sub-route
  const isPortfolioActive =
    location.pathname === "/portfolio" ||
    location.pathname.startsWith("/portfolio/");

  const sections: NavSectionDef[] = [
    {
      label: t.nav.overview,
      items: [
        { to: "/dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
      ],
    },
    {
      label: t.nav.analytics,
      items: [{ to: "/analytics", label: t.nav.analytics, icon: Globe }],
    },
    {
      label: t.nav.investorPortal,
      items: [
        {
          to: "/portal/projects",
          label: t.nav.investorPortal,
          icon: BarChart3,
          isPortal: true,
        },
        ...(showAdminItems
          ? [
              {
                to: "/portal/admin",
                label: t.nav.projectManagement,
                icon: Settings2,
              },
              {
                to: "/portal/admins",
                label: t.nav.manageAdmins,
                icon: ShieldCheck,
              },
              {
                to: "/content-editor",
                label: t.nav.contentEditor,
                icon: Edit3,
              },
            ]
          : []),
      ],
    },
    {
      label: t.nav.management,
      operatorOnly: true,
      items: [
        { to: "/revenue", label: t.nav.revenue, icon: DollarSign },
        { to: "/tenants", label: t.nav.tenants, icon: Users },
        { to: "/properties", label: t.nav.properties, icon: Building2 },
      ],
    },
    {
      label: t.nav.other,
      items: [
        { to: "/documents", label: t.nav.documents, icon: FileText },
        { to: "/founder", label: t.nav.founderUpdate, icon: MessageSquare },
      ],
    },
  ];

  const visibleSections = sections
    .filter((s) => !(isInvestorModePreview && s.operatorOnly))
    .map((s) => ({
      ...s,
      items: s.items.filter(
        (item) =>
          !(isInvestorModePreview && OPERATOR_ONLY_ROUTES.includes(item.to)),
      ),
    }))
    .filter((s) => s.items.length > 0);

  function NavItem({
    to,
    label,
    icon: Icon,
    isPortal,
    flag,
    isSubItem,
  }: NavItemDef) {
    const active =
      location.pathname === to ||
      (to !== "/dashboard" &&
        to !== "/portfolio" &&
        location.pathname.startsWith(to));
    const portfolioOverviewActive =
      to === "/portfolio" && location.pathname === "/portfolio";

    const isActive = to === "/portfolio" ? portfolioOverviewActive : active;

    return (
      <Link
        to={to}
        onClick={onClose}
        className={cn(
          "flex items-center gap-2.5 py-2 text-[13px] font-display font-medium rounded-sm w-full min-w-0",
          "transition-colors duration-150",
          isSubItem ? "px-3 pl-8" : "px-3",
          isActive ? "font-semibold" : "hover:text-foreground",
          isPortal && !isActive && "hover:bg-[oklch(0.675_0.115_62_/_0.07)]",
        )}
        style={
          isActive
            ? {
                background: "oklch(0.675 0.115 62 / 0.1)",
                color: COLORS.gold,
                borderLeft: `3px solid ${COLORS.gold}`,
                paddingLeft: isSubItem
                  ? "calc(2rem - 3px)"
                  : "calc(0.75rem - 3px)",
              }
            : isPortal
              ? {
                  color: "oklch(0.62 0.09 62)",
                  borderLeft: "3px solid oklch(0.675 0.115 62 / 0.45)",
                  paddingLeft: "calc(0.75rem - 3px)",
                }
              : { color: COLORS.textSecondary }
        }
        data-ocid={`nav-${to.replace(/\//g, "-").replace(/^-/, "")}`}
      >
        {flag ? (
          <span className="text-base leading-none shrink-0">{flag}</span>
        ) : (
          <Icon
            className="w-4 h-4 shrink-0"
            style={isActive || isPortal ? { color: COLORS.gold } : {}}
          />
        )}
        <span className="truncate flex-1">{label}</span>
        {isPortal && (
          <span
            className="shrink-0 text-[8px] font-display font-black uppercase tracking-[0.18em] px-1.5 py-0.5 rounded"
            style={{
              color: COLORS.gold,
              background: "oklch(0.675 0.115 62 / 0.12)",
              border: `1px solid ${COLORS.goldBorder}`,
            }}
          >
            PORTAL
          </span>
        )}
      </Link>
    );
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
          }}
          role="presentation"
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-30 h-full w-[240px] flex flex-col transition-transform duration-300",
          "lg:static lg:translate-x-0 lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
        style={{
          background: "var(--sidebar-background)",
          borderRight: "1px solid oklch(0.675 0.115 62 / 0.18)",
        }}
        data-ocid="sidebar"
      >
        {/* Brand mark */}
        <div
          className="flex items-center justify-between px-5 pt-6 pb-5"
          style={{ borderBottom: "1px solid oklch(0.675 0.115 62 / 0.12)" }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <VCLogo size={40} className="shrink-0" />
            <div className="min-w-0">
              <p
                className="font-display font-black text-[12px] leading-none uppercase tracking-[0.2em]"
                style={{ color: "var(--sidebar-foreground, oklch(0.93 0 0))" }}
              >
                VICTORIUM
              </p>
              <p
                className="font-display font-semibold text-[9px] leading-none uppercase tracking-[0.26em] mt-1.5"
                style={{ color: COLORS.gold }}
              >
                CAPITAL
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1 rounded text-muted-foreground hover:text-foreground transition-colors duration-150"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Investor View badge */}
        {isInvestorModePreview && (
          <div
            className="mx-3 mt-3 px-3 py-1.5 rounded text-center"
            style={{
              background: "oklch(0.675 0.115 62 / 0.08)",
              border: "1px solid oklch(0.675 0.115 62 / 0.25)",
            }}
            data-ocid="investor-view-badge"
          >
            <span
              className="text-[9px] font-display font-black uppercase tracking-[0.2em]"
              style={{ color: COLORS.gold }}
            >
              INVESTOR VIEW
            </span>
          </div>
        )}

        {/* Navigation */}
        <nav
          className="flex-1 px-3 py-4 overflow-y-auto space-y-4 scrollbar-thin"
          aria-label="Main navigation"
        >
          {/* Overview section */}
          {visibleSections
            .filter((s) => s.label === t.nav.overview)
            .map((section) => (
              <div key={section.label}>
                <p
                  className="px-2 pb-1.5 font-display font-bold uppercase"
                  style={{
                    fontSize: "10px",
                    color: "oklch(0.675 0.115 62 / 0.38)",
                    letterSpacing: "0.22em",
                  }}
                >
                  {section.label}
                </p>
                <div className="space-y-0.5">
                  {section.items.map((item) => (
                    <NavItem key={item.to} {...item} />
                  ))}
                </div>
              </div>
            ))}

          {/* ── Portfolio section with country sub-items ── */}
          <div>
            <div
              className="mx-2 mb-3 h-px"
              style={{
                background:
                  "linear-gradient(to right, oklch(0.675 0.115 62 / 0.35), transparent)",
              }}
            />
            <p
              className="px-2 pb-1.5 font-display font-bold uppercase"
              style={{
                fontSize: "10px",
                color: "oklch(0.675 0.115 62 / 0.38)",
                letterSpacing: "0.22em",
              }}
            >
              {t.nav.portfolio}
            </p>
            <div className="space-y-0.5">
              {/* Portfolio Overview */}
              <NavItem
                to="/portfolio"
                label="Portfolio Overview"
                icon={TrendingUp}
              />

              {/* Country module toggle */}
              <button
                type="button"
                onClick={() => setPortfolioExpanded(!portfolioExpanded)}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 text-[12px] font-display font-semibold rounded-sm w-full min-w-0",
                  "transition-colors duration-150 uppercase tracking-[0.08em]",
                )}
                style={{
                  color: isPortfolioActive
                    ? COLORS.gold
                    : "oklch(0.675 0.115 62 / 0.65)",
                }}
                data-ocid="portfolio-countries-toggle"
              >
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span className="flex-1 text-left">Countries</span>
                {portfolioExpanded ? (
                  <ChevronDown className="w-3 h-3 shrink-0" />
                ) : (
                  <ChevronRight className="w-3 h-3 shrink-0" />
                )}
              </button>

              {/* Country sub-items — always visible by default */}
              {portfolioExpanded && (
                <div className="space-y-0.5 ml-1">
                  <NavItem
                    to="/portfolio/iceland"
                    label="Iceland"
                    icon={Globe}
                    flag="🇮🇸"
                    isSubItem
                  />
                  <NavItem
                    to="/portfolio/panama"
                    label="Panama"
                    icon={Globe}
                    flag="🇵🇦"
                    isSubItem
                  />
                  <NavItem
                    to="/portfolio/madeira"
                    label="Madeira / Portugal"
                    icon={Globe}
                    flag="🇵🇹"
                    isSubItem
                  />
                </div>
              )}

              {/* Other portfolio items */}
              <NavItem to="/assets" label={t.nav.assets} icon={Building2} />
              <NavItem to="/projects" label={t.nav.projects} icon={Zap} />
              <NavItem
                to="/distributions"
                label={t.nav.distributions}
                icon={Wallet}
              />
            </div>
          </div>

          {/* Remaining sections */}
          {visibleSections
            .filter(
              (s) => s.label !== t.nav.overview && s.label !== t.nav.portfolio,
            )
            .map((section) => (
              <div key={section.label}>
                <div
                  className="mx-2 mb-3 h-px"
                  style={{
                    background:
                      "linear-gradient(to right, oklch(0.675 0.115 62 / 0.35), transparent)",
                  }}
                />
                <p
                  className="px-2 pb-1.5 font-display font-bold uppercase"
                  style={{
                    fontSize: "10px",
                    color: "oklch(0.675 0.115 62 / 0.38)",
                    letterSpacing: "0.22em",
                  }}
                >
                  {section.label}
                </p>
                <div className="space-y-0.5">
                  {section.items.map((item) => (
                    <NavItem key={item.to} {...item} />
                  ))}
                </div>
              </div>
            ))}
        </nav>

        {/* Footer */}
        <div
          className="px-5 py-4"
          style={{ borderTop: "1px solid oklch(0.675 0.115 62 / 0.08)" }}
        >
          <p
            className="text-[10px] font-body"
            style={{ color: COLORS.textSecondary }}
          >
            © {new Date().getFullYear()}{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent focus-visible:text-accent transition-colors duration-150"
              style={{ color: COLORS.textSecondary }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </aside>
    </>
  );
}
