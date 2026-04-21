import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { ChevronDown, LogOut, Menu, Moon, Sun } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useLocale } from "../hooks/useLocale";
import { COLORS } from "../lib/colorConstants";
import { useInvestorModeStore } from "../store/investorModeStore";
import { useThemeStore } from "../store/themeStore";
import type { Currency } from "../types/locale";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  title: string;
  children: ReactNode;
  className?: string;
}

const CURRENCIES: Currency[] = ["USD", "PLN", "ISK", "EUR"];

export function Layout({ title, children, className }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { clear, loginStatus } = useInternetIdentity();
  const { t, language, currency, setLanguage, setCurrency } = useLocale();
  const { isInvestorModePreview, setInvestorModePreview } =
    useInvestorModeStore();
  const { isLightMode, toggleTheme } = useThemeStore();

  const isAuthenticated = loginStatus === "success";

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        {/* Header */}
        <header
          className="shrink-0 flex items-center justify-between h-[52px] px-4 lg:px-5 z-10"
          style={{
            background: "oklch(var(--card))",
            borderBottom: `1px solid ${COLORS.goldBorder}`,
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          {/* Left: mobile menu + page title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded text-muted-foreground hover:text-foreground transition-colors-fast"
              aria-label="Open sidebar"
              data-ocid="sidebar-toggle"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span
              className="font-display font-semibold text-[11px] uppercase tracking-[0.16em] truncate hidden sm:block"
              style={{ color: COLORS.goldDim }}
            >
              {title}
            </span>
          </div>

          {/* Centre: Operator / Investor mode segmented toggle */}
          {isAuthenticated && (
            <div
              className="hidden md:flex items-center rounded-full overflow-hidden absolute left-1/2 -translate-x-1/2"
              style={{
                border: `1px solid ${COLORS.goldBorder}`,
                background: COLORS.goldSubtle,
              }}
              aria-label="View mode"
              data-ocid="view-mode-toggle"
            >
              <button
                type="button"
                onClick={() => setInvestorModePreview(false)}
                aria-pressed={!isInvestorModePreview}
                data-ocid="operator-mode-btn"
                className={cn(
                  "px-4 py-1 text-[11px] font-display font-semibold uppercase tracking-[0.1em] transition-all duration-200",
                  !isInvestorModePreview
                    ? "rounded-full"
                    : "text-muted-foreground hover:text-foreground",
                )}
                style={
                  !isInvestorModePreview
                    ? {
                        background: "oklch(0.675 0.115 62 / 0.15)",
                        color: COLORS.gold,
                        boxShadow:
                          "inset 0 0 0 1px oklch(0.675 0.115 62 / 0.45)",
                      }
                    : {}
                }
              >
                Operator
              </button>

              <div
                className="w-px h-3.5"
                style={{ background: "oklch(0.675 0.115 62 / 0.22)" }}
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setInvestorModePreview(true)}
                aria-pressed={isInvestorModePreview}
                data-ocid="investor-mode-btn"
                className={cn(
                  "px-4 py-1 text-[11px] font-display font-semibold uppercase tracking-[0.1em] transition-all duration-200",
                  isInvestorModePreview
                    ? "rounded-full"
                    : "text-muted-foreground hover:text-foreground",
                )}
                style={
                  isInvestorModePreview
                    ? {
                        background: "oklch(0.675 0.115 62 / 0.15)",
                        color: COLORS.gold,
                        boxShadow:
                          "inset 0 0 0 1px oklch(0.675 0.115 62 / 0.45)",
                      }
                    : {}
                }
              >
                Investor
              </button>
            </div>
          )}

          {/* Right: controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Mobile compact mode toggle */}
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => setInvestorModePreview(!isInvestorModePreview)}
                className="md:hidden p-1.5 rounded transition-colors-fast"
                style={{ color: COLORS.gold }}
                aria-label={
                  isInvestorModePreview
                    ? "Switch to Operator Mode"
                    : "Switch to Investor Mode"
                }
                data-ocid="mobile-mode-toggle"
                title={
                  isInvestorModePreview ? "Operator Mode" : "Investor Mode"
                }
              >
                <span
                  className="text-[9px] font-display font-black uppercase tracking-[0.12em] leading-none px-1.5 py-1 rounded"
                  style={{
                    border: `1px solid ${COLORS.goldBorder}`,
                    color: COLORS.gold,
                  }}
                >
                  {isInvestorModePreview ? "INV" : "OPR"}
                </span>
              </button>
            )}

            {/* Language toggle */}
            <div
              className="flex items-center rounded overflow-hidden"
              style={{ border: `1px solid ${COLORS.goldBorder}` }}
              data-ocid="language-toggle"
            >
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={cn(
                  "px-2.5 py-1 text-[11px] font-display font-semibold uppercase tracking-[0.08em] transition-colors-fast",
                  language === "en"
                    ? "text-gold"
                    : "text-muted-foreground hover:text-foreground",
                )}
                style={
                  language === "en"
                    ? { background: "oklch(0.675 0.115 62 / 0.12)" }
                    : {}
                }
                aria-pressed={language === "en"}
                data-ocid="lang-en-btn"
              >
                EN
              </button>
              <div
                className="w-px h-4"
                style={{ background: COLORS.goldBorder }}
              />
              <button
                type="button"
                onClick={() => setLanguage("pl")}
                className={cn(
                  "px-2.5 py-1 text-[11px] font-display font-semibold uppercase tracking-[0.08em] transition-colors-fast",
                  language === "pl"
                    ? "text-gold"
                    : "text-muted-foreground hover:text-foreground",
                )}
                style={
                  language === "pl"
                    ? { background: "oklch(0.675 0.115 62 / 0.12)" }
                    : {}
                }
                aria-pressed={language === "pl"}
                data-ocid="lang-pl-btn"
              >
                PL
              </button>
            </div>

            {/* Currency selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-display font-semibold uppercase tracking-[0.08em] transition-colors-fast text-muted-foreground hover:text-foreground"
                  style={{ border: `1px solid ${COLORS.goldBorder}` }}
                  data-ocid="currency-selector"
                >
                  {currency}
                  <ChevronDown className="w-3 h-3" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-popover min-w-[80px]"
                style={{ border: `1px solid ${COLORS.goldBorder}` }}
              >
                {CURRENCIES.map((c) => (
                  <DropdownMenuItem
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={cn(
                      "text-[11px] font-display font-semibold cursor-pointer uppercase tracking-wider",
                      c === currency
                        ? "text-gold bg-accent/10"
                        : "text-muted-foreground",
                    )}
                    data-ocid={`currency-option-${c.toLowerCase()}`}
                  >
                    {c}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={
                isLightMode ? "Switch to Dark Mode" : "Switch to Light Mode"
              }
              aria-label={
                isLightMode ? "Switch to Dark Mode" : "Switch to Light Mode"
              }
              className="p-1.5 rounded transition-colors-fast text-muted-foreground hover:text-foreground"
              style={{ color: COLORS.gold }}
              data-ocid="theme-toggle-btn"
            >
              {isLightMode ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            {/* Logout */}
            {isAuthenticated && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => clear()}
                className="gap-1.5 text-muted-foreground hover:text-foreground h-7 px-2"
                aria-label="Log out"
                data-ocid="logout-btn"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline text-[11px] font-display uppercase tracking-widest">
                  {t.common.logout}
                </span>
              </Button>
            )}
          </div>
        </header>

        {/* Page content — centered with max-width */}
        <main className={cn("flex-1 overflow-auto bg-background", className)}>
          <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-5 lg:py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
