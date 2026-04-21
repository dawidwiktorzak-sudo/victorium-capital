import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AlertCircle,
  BarChart2,
  BookOpen,
  Download,
  FileBarChart,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Lock,
  Receipt,
  Scale,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import { COLORS } from "../lib/colorConstants";

const GOLD = COLORS.gold;

interface DocumentItem {
  name: string;
  date: string;
  type: "PDF" | "XLSX" | "DOCX";
  size: string;
  restricted: boolean;
}

interface DocCategory {
  id: string;
  label: string;
  icon: React.ElementType;
  description: string;
  documents: DocumentItem[];
}

const CATEGORIES: DocCategory[] = [
  {
    id: "subscription",
    label: "Subscription Agreements",
    icon: Scale,
    description: "Investor subscription and commitment documents",
    documents: [
      {
        name: "Subscription Agreement — Investor Class A",
        date: "Jan 15, 2024",
        type: "PDF",
        size: "842 KB",
        restricted: true,
      },
      {
        name: "Subscription Agreement — Investor Class B",
        date: "Mar 02, 2024",
        type: "PDF",
        size: "798 KB",
        restricted: true,
      },
      {
        name: "Capital Commitment Letter — Q4 2023",
        date: "Oct 10, 2023",
        type: "PDF",
        size: "312 KB",
        restricted: true,
      },
      {
        name: "Accredited Investor Certification",
        date: "Jan 15, 2024",
        type: "PDF",
        size: "220 KB",
        restricted: true,
      },
    ],
  },
  {
    id: "jv",
    label: "JV Agreements",
    icon: FolderOpen,
    description: "Joint venture partnership agreements",
    documents: [
      {
        name: "JV Agreement — Reykjavik Phase I",
        date: "Feb 20, 2023",
        type: "PDF",
        size: "1.2 MB",
        restricted: true,
      },
      {
        name: "JV Agreement — Panama City Residential",
        date: "Jun 05, 2023",
        type: "PDF",
        size: "987 KB",
        restricted: true,
      },
      {
        name: "JV Amendment — Madeira Hospitality",
        date: "Nov 14, 2023",
        type: "PDF",
        size: "450 KB",
        restricted: true,
      },
    ],
  },
  {
    id: "operating",
    label: "Operating Agreements",
    icon: BookOpen,
    description: "LLC and entity operating agreements",
    documents: [
      {
        name: "VC Iceland Holdings LLC — Operating Agreement",
        date: "Jan 01, 2023",
        type: "PDF",
        size: "1.4 MB",
        restricted: true,
      },
      {
        name: "VC Panama SPV — Operating Agreement",
        date: "May 15, 2023",
        type: "PDF",
        size: "1.1 MB",
        restricted: true,
      },
      {
        name: "VC Madeira GP — Operating Agreement",
        date: "Sep 01, 2023",
        type: "PDF",
        size: "890 KB",
        restricted: true,
      },
      {
        name: "Management Services Agreement",
        date: "Jan 01, 2023",
        type: "PDF",
        size: "620 KB",
        restricted: true,
      },
      {
        name: "Fee Schedule & Side Letter",
        date: "Jan 01, 2023",
        type: "PDF",
        size: "180 KB",
        restricted: true,
      },
    ],
  },
  {
    id: "quarterly",
    label: "Quarterly Reports",
    icon: BarChart2,
    description: "Investor quarterly performance reports",
    documents: [
      {
        name: "Q1 2026 — Quarterly Investor Report",
        date: "Apr 10, 2026",
        type: "PDF",
        size: "3.2 MB",
        restricted: false,
      },
      {
        name: "Q4 2025 — Quarterly Investor Report",
        date: "Jan 12, 2026",
        type: "PDF",
        size: "3.0 MB",
        restricted: false,
      },
      {
        name: "Q3 2025 — Quarterly Investor Report",
        date: "Oct 08, 2025",
        type: "PDF",
        size: "2.8 MB",
        restricted: false,
      },
      {
        name: "Q2 2025 — Quarterly Investor Report",
        date: "Jul 10, 2025",
        type: "PDF",
        size: "2.7 MB",
        restricted: false,
      },
      {
        name: "Q1 2025 — Quarterly Investor Report",
        date: "Apr 09, 2025",
        type: "PDF",
        size: "2.5 MB",
        restricted: false,
      },
    ],
  },
  {
    id: "distributions",
    label: "Distribution Statements",
    icon: Receipt,
    description: "Historical distribution records and statements",
    documents: [
      {
        name: "Distribution Statement — March 2026",
        date: "Mar 31, 2026",
        type: "PDF",
        size: "245 KB",
        restricted: false,
      },
      {
        name: "Distribution Statement — December 2025",
        date: "Dec 31, 2025",
        type: "PDF",
        size: "240 KB",
        restricted: false,
      },
      {
        name: "Distribution Statement — September 2025",
        date: "Sep 30, 2025",
        type: "PDF",
        size: "238 KB",
        restricted: false,
      },
      {
        name: "Distribution Statement — June 2025",
        date: "Jun 30, 2025",
        type: "PDF",
        size: "232 KB",
        restricted: false,
      },
      {
        name: "Annual Distribution Summary — 2025",
        date: "Jan 15, 2026",
        type: "XLSX",
        size: "185 KB",
        restricted: false,
      },
    ],
  },
  {
    id: "tax",
    label: "Tax Statements",
    icon: FileBarChart,
    description: "Annual K-1s and tax documentation",
    documents: [
      {
        name: "Schedule K-1 — Tax Year 2025",
        date: "Feb 28, 2026",
        type: "PDF",
        size: "320 KB",
        restricted: true,
      },
      {
        name: "Schedule K-1 — Tax Year 2024",
        date: "Mar 01, 2025",
        type: "PDF",
        size: "310 KB",
        restricted: true,
      },
      {
        name: "Foreign Tax Credit Statement — 2025",
        date: "Feb 28, 2026",
        type: "PDF",
        size: "215 KB",
        restricted: true,
      },
      {
        name: "PFIC Annual Information Statement — 2025",
        date: "Feb 28, 2026",
        type: "PDF",
        size: "195 KB",
        restricted: true,
      },
    ],
  },
  {
    id: "updates",
    label: "Project Updates",
    icon: AlertCircle,
    description: "Individual project progress and milestone updates",
    documents: [
      {
        name: "Reykjavik Phase I — Q1 2026 Progress Report",
        date: "Apr 05, 2026",
        type: "PDF",
        size: "1.8 MB",
        restricted: false,
      },
      {
        name: "Panama City Phase II — Construction Update",
        date: "Mar 20, 2026",
        type: "PDF",
        size: "2.1 MB",
        restricted: false,
      },
      {
        name: "Madeira Hospitality — Reposition Summary",
        date: "Feb 15, 2026",
        type: "PDF",
        size: "1.5 MB",
        restricted: false,
      },
      {
        name: "Lisbon Pipeline — Due Diligence Report",
        date: "Mar 01, 2026",
        type: "PDF",
        size: "950 KB",
        restricted: true,
      },
      {
        name: "Warsaw Residential — Site Assessment",
        date: "Mar 28, 2026",
        type: "PDF",
        size: "780 KB",
        restricted: true,
      },
    ],
  },
  {
    id: "financial",
    label: "Financial Summaries",
    icon: FileText,
    description: "Portfolio financial summary reports",
    documents: [
      {
        name: "Portfolio Financial Summary — 2025 Annual",
        date: "Jan 30, 2026",
        type: "PDF",
        size: "2.4 MB",
        restricted: false,
      },
      {
        name: "NAV Calculation — Q1 2026",
        date: "Apr 10, 2026",
        type: "XLSX",
        size: "480 KB",
        restricted: false,
      },
      {
        name: "Cash Flow Model — Base Case 2026",
        date: "Feb 01, 2026",
        type: "XLSX",
        size: "620 KB",
        restricted: false,
      },
      {
        name: "Portfolio Valuation Report — Dec 2025",
        date: "Jan 15, 2026",
        type: "PDF",
        size: "1.9 MB",
        restricted: true,
      },
    ],
  },
];

// ── Type Badge ─────────────────────────────────────────────────────────────────
function TypeBadge({ type }: { type: DocumentItem["type"] }) {
  const colors: Record<DocumentItem["type"], string> = {
    PDF: "oklch(0.58 0.22 22 / 0.14)",
    XLSX: "oklch(0.62 0.18 145 / 0.14)",
    DOCX: "oklch(0.55 0.15 250 / 0.14)",
  };
  const textColors: Record<DocumentItem["type"], string> = {
    PDF: "oklch(0.65 0.18 22)",
    XLSX: "oklch(0.55 0.18 145)",
    DOCX: "oklch(0.50 0.15 250)",
  };
  const borderColors: Record<DocumentItem["type"], string> = {
    PDF: "oklch(0.58 0.22 22 / 0.35)",
    XLSX: "oklch(0.62 0.18 145 / 0.35)",
    DOCX: "oklch(0.55 0.15 250 / 0.35)",
  };
  const Icon = type === "XLSX" ? FileSpreadsheet : FileText;
  return (
    <span
      className="inline-flex items-center gap-1 text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded"
      style={{
        background: colors[type],
        color: textColors[type],
        border: `1px solid ${borderColors[type]}`,
      }}
    >
      <Icon className="w-3 h-3" />
      {type}
    </span>
  );
}

// ── Document Row ───────────────────────────────────────────────────────────────
function DocumentRow({
  doc,
  index,
  categoryId,
}: {
  doc: DocumentItem;
  index: number;
  categoryId: string;
}) {
  return (
    <div
      className="flex items-center gap-4 py-3.5 px-4 transition-colors-fast hover:bg-primary/5 group"
      style={{ borderBottom: "1px solid oklch(var(--border) / 0.08)" }}
      data-ocid={`documents.${categoryId}.item.${index + 1}`}
    >
      {/* File icon */}
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: COLORS.goldSubtle }}
      >
        <FileText className="w-4 h-4 text-gold" />
      </div>

      {/* Name + meta */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-display font-semibold text-foreground truncate">
          {doc.name}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[11px] text-muted-foreground">{doc.date}</span>
          <span className="text-muted-foreground text-[10px]">·</span>
          <span className="text-[11px] text-muted-foreground">{doc.size}</span>
        </div>
      </div>

      {/* Type badge */}
      <div className="shrink-0 hidden sm:block">
        <TypeBadge type={doc.type} />
      </div>

      {/* Restricted indicator */}
      {doc.restricted && (
        <div
          className="hidden md:flex items-center gap-1 shrink-0 text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded"
          style={{
            color: COLORS.gold,
            background: COLORS.goldSubtle,
            border: `1px solid ${COLORS.goldBorder}`,
          }}
        >
          <Lock className="w-2.5 h-2.5" />
          Restricted
        </div>
      )}

      {/* Download button */}
      <Tooltip>
        <TooltipTrigger asChild>
          <span>
            <button
              type="button"
              disabled
              className="btn-gold flex items-center gap-1.5 shrink-0 opacity-45 cursor-not-allowed text-[11px] px-3 py-1.5"
              data-ocid={`documents.${categoryId}.download.${index + 1}`}
              aria-label="Download document"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </button>
          </span>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p className="text-xs">Available to authorized investors</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export function DocumentsPage() {
  const [activeTab, setActiveTab] = useState<string>(CATEGORIES[0].id);
  const active = CATEGORIES.find((c) => c.id === activeTab) ?? CATEGORIES[0];

  const totalDocs = CATEGORIES.reduce((s, c) => s + c.documents.length, 0);
  const totalRestricted = CATEGORIES.reduce(
    (s, c) => s + c.documents.filter((d) => d.restricted).length,
    0,
  );

  return (
    <TooltipProvider>
      <PageWrapper data-ocid="documents.page">
        <SectionHeader
          title="Document Vault"
          subtitle="Secure document management — agreements, reports, statements, and project updates"
        />

        {/* Vault indicator strip */}
        <div
          className="rounded-xl p-3.5 flex items-center gap-3"
          style={{
            background: COLORS.goldSubtle,
            border: `1px solid ${COLORS.goldBorder}`,
          }}
          data-ocid="documents.notice"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "oklch(var(--card) / 0.5)" }}
          >
            <Shield className="w-4 h-4 text-gold" />
          </div>
          <div>
            <p className="text-[11px] font-display font-bold uppercase tracking-wider mb-0.5 text-gold">
              Secure Vault · Encrypted · Access-Controlled
            </p>
            <p className="text-xs text-muted-foreground">
              Restricted documents require authorization.{" "}
              <span className="text-foreground font-display font-semibold">
                Contact Dawid
              </span>{" "}
              to request access.
            </p>
          </div>
          {/* Quick stats */}
          <div className="ml-auto hidden md:flex items-center gap-6 shrink-0">
            {[
              { label: "Total Files", value: totalDocs },
              { label: "Categories", value: CATEGORIES.length },
              { label: "Restricted", value: totalRestricted },
            ].map((s) => (
              <div key={s.label} className="text-right">
                <p className="font-mono font-bold text-sm text-foreground tabular-nums">
                  {s.value}
                </p>
                <p className="text-[10px] text-muted-foreground font-display uppercase tracking-wider">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile category scrollable filter tabs */}
        <div
          className="md:hidden flex gap-2 overflow-x-auto pb-1"
          data-ocid="documents.mobile_tabs"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className="btn-gold flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0"
                style={
                  isActive
                    ? {
                        background: COLORS.goldSubtle,
                        borderColor: GOLD,
                      }
                    : undefined
                }
                data-ocid={`documents.mobile_tab.${cat.id}`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Desktop layout: sidebar + content panel */}
        <div className="flex gap-5">
          {/* Category sidebar */}
          <nav
            className="w-52 shrink-0 hidden md:flex flex-col gap-1"
            data-ocid="documents.categories"
          >
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-smooth w-full"
                  style={{
                    background: isActive ? COLORS.goldSubtle : "transparent",
                    border: isActive
                      ? `1px solid ${COLORS.goldBorder}`
                      : "1px solid transparent",
                    color: isActive ? GOLD : undefined,
                  }}
                  data-ocid={`documents.tab.${cat.id}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <div className="min-w-0">
                    <p
                      className="text-[11px] font-display font-semibold truncate leading-tight"
                      style={{ color: isActive ? GOLD : undefined }}
                    >
                      {isActive ? (
                        cat.label
                      ) : (
                        <span className="text-foreground">{cat.label}</span>
                      )}
                    </p>
                    <p className="text-[10px] mt-0.5 text-muted-foreground">
                      {cat.documents.length} files
                    </p>
                  </div>
                  {isActive && (
                    <div
                      className="ml-auto w-1 h-5 rounded-full shrink-0"
                      style={{ background: GOLD }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Document panel */}
          <div className="flex-1 min-w-0" data-ocid="documents.panel">
            <div className="glass-card rounded-2xl overflow-hidden">
              {/* Panel header */}
              <div
                className="px-5 py-4 flex items-center justify-between border-b border-border/15"
                style={{ background: "oklch(var(--card))" }}
              >
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = active.icon;
                    return (
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: COLORS.goldSubtle }}
                      >
                        <Icon className="w-4 h-4 text-gold" />
                      </div>
                    );
                  })()}
                  <div>
                    <p className="font-display font-bold text-sm uppercase tracking-[0.10em] text-gold">
                      {active.label}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {active.description}
                    </p>
                  </div>
                </div>
                <span className="badge-gold">
                  {active.documents.length} files
                </span>
              </div>

              {/* Document rows */}
              <div className="px-1 py-1" data-ocid="documents.list">
                {active.documents.length === 0 ? (
                  <div
                    className="py-14 text-center"
                    data-ocid="documents.empty_state"
                  >
                    <div
                      className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4"
                      style={{ background: COLORS.goldSubtle }}
                    >
                      <FolderOpen className="w-5 h-5 text-gold" />
                    </div>
                    <p className="font-display font-bold text-foreground mb-1">
                      No documents yet
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Documents will appear here when added.
                    </p>
                  </div>
                ) : (
                  active.documents.map((doc, i) => (
                    <DocumentRow
                      key={doc.name}
                      doc={doc}
                      index={i}
                      categoryId={active.id}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </PageWrapper>
    </TooltipProvider>
  );
}
