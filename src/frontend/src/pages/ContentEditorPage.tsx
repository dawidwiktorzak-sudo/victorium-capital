import { SectionHeader } from "@/components/SectionHeader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  type SiteContent,
  useIsAdmin,
  useSiteContent,
  useUpdateSiteContent,
} from "@/hooks/useBackend";
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  FileText,
  Lock,
  MessageSquare,
  Save,
  Video,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { COLORS } from "../lib/colorConstants";

const GOLD = COLORS.gold;

const goldInput =
  "bg-[oklch(0.09_0.002_60)] border-[oklch(0.675_0.115_62_/_0.2)] text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.675_0.115_62_/_0.65)] focus:ring-1 focus:ring-[oklch(0.675_0.115_62_/_0.25)] transition-colors duration-200";

// ── Field label ────────────────────────────────────────────────────────────────

function FieldLabel({
  htmlFor,
  children,
}: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <Label
      htmlFor={htmlFor}
      className="text-[10px] font-display font-semibold uppercase tracking-[0.18em]"
      style={{ color: GOLD }}
    >
      {children}
    </Label>
  );
}

// ── Section card ───────────────────────────────────────────────────────────────

interface SectionCardProps {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  onSave: () => void;
  isSaving: boolean;
  saved?: boolean;
}

function SectionCard({
  icon: Icon,
  title,
  children,
  onSave,
  isSaving,
  saved,
}: SectionCardProps) {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.675 0.115 62 / 0.18)",
      }}
    >
      {/* Card header */}
      <div
        className="px-5 py-3 flex items-center justify-between"
        style={{
          borderBottom: "1px solid oklch(0.675 0.115 62 / 0.12)",
          background: "oklch(0.675 0.115 62 / 0.04)",
        }}
      >
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-gold" />
          <span className="font-display font-bold text-[10px] uppercase tracking-[0.18em] text-gold">
            {title}
          </span>
        </div>
        {saved && (
          <span
            className="flex items-center gap-1 text-[10px] font-display uppercase tracking-wide"
            style={{ color: "oklch(0.62 0.18 145)" }}
          >
            <CheckCircle2 className="w-3 h-3" />
            Saved
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="p-5 space-y-4">{children}</div>

      {/* Card footer */}
      <div
        className="px-5 py-3 flex justify-end"
        style={{ borderTop: "1px solid oklch(0.675 0.115 62 / 0.08)" }}
      >
        <button
          type="button"
          onClick={onSave}
          disabled={isSaving}
          className="btn-gold flex items-center gap-2 text-xs"
          style={
            isSaving
              ? { opacity: 0.6, cursor: "not-allowed" }
              : {
                  background: "oklch(0.675 0.115 62 / 0.08)",
                  boxShadow: "0 0 16px oklch(0.675 0.115 62 / 0.12)",
                }
          }
          data-ocid={`${title.toLowerCase().replace(/\s+/g, "-")}.save_button`}
        >
          <Save className="w-3 h-3" />
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

// ── Loading skeleton ───────────────────────────────────────────────────────────

function EditorSkeleton() {
  return (
    <div className="space-y-6" data-ocid="editor-loading_state">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-xl p-5 space-y-4"
          style={{
            background: "oklch(0.10 0.002 60)",
            border: "1px solid oklch(0.675 0.115 62 / 0.12)",
          }}
        >
          <Skeleton className="h-3 w-32 bg-muted/60" />
          <Skeleton className="h-9 w-full bg-muted/60" />
          <Skeleton className="h-20 w-full bg-muted/60" />
        </div>
      ))}
    </div>
  );
}

// ── Access denied ─────────────────────────────────────────────────────────────

function AccessDenied() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-5 py-24 rounded-xl"
      style={{
        border: "1px dashed oklch(0.58 0.22 22 / 0.3)",
        background: "oklch(0.10 0.002 60 / 0.5)",
      }}
      data-ocid="editor-access-denied"
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{
          background: "oklch(0.58 0.22 22 / 0.08)",
          border: "1px solid oklch(0.58 0.22 22 / 0.2)",
        }}
      >
        <Lock className="w-8 h-8 text-destructive" />
      </div>
      <div className="text-center space-y-1">
        <p className="font-display font-bold text-foreground uppercase tracking-wide text-sm">
          Access Denied
        </p>
        <p className="text-muted-foreground font-body text-sm max-w-xs">
          You need administrator privileges to access the Content Editor.
        </p>
      </div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export function ContentEditorPage() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: siteContent, isLoading: isContentLoading } = useSiteContent();
  const updateMutation = useUpdateSiteContent();

  // Local draft state — separate per section
  const [hero, setHero] = useState({ headline: "", subtext: "" });
  const [founder, setFounder] = useState({
    title: "",
    date: "",
    body: "",
    marketCommentary: "",
    projectNote: "",
    hasVideo: false,
  });
  const [about, setAbout] = useState({ title: "", subtext: "" });

  // Track which sections were just saved
  const [savedSections, setSavedSections] = useState<Record<string, boolean>>(
    {},
  );

  // Hydrate local state from backend data when it loads
  useEffect(() => {
    if (!siteContent) return;
    setHero({
      headline: siteContent.heroHeadline,
      subtext: siteContent.heroSubtext,
    });
    setFounder({
      title: siteContent.founderTitle,
      date: siteContent.founderDate,
      body: siteContent.founderBody,
      marketCommentary: siteContent.founderMarketCommentary,
      projectNote: siteContent.founderProjectNote,
      hasVideo: siteContent.founderHasVideo,
    });
    setAbout({
      title: siteContent.aboutTitle,
      subtext: siteContent.aboutSubtext,
    });
  }, [siteContent]);

  async function save(section: string, partial: Partial<SiteContent>) {
    if (!siteContent) return;
    const updated: SiteContent = {
      heroHeadline: hero.headline,
      heroSubtext: hero.subtext,
      founderTitle: founder.title,
      founderDate: founder.date,
      founderBody: founder.body,
      founderMarketCommentary: founder.marketCommentary,
      founderProjectNote: founder.projectNote,
      founderHasVideo: founder.hasVideo,
      aboutTitle: about.title,
      aboutSubtext: about.subtext,
      ...partial,
    };
    try {
      await updateMutation.mutateAsync(updated);
      toast.success("Content saved successfully");
      setSavedSections((prev) => ({ ...prev, [section]: true }));
      setTimeout(
        () => setSavedSections((prev) => ({ ...prev, [section]: false })),
        3000,
      );
    } catch {
      toast.error("Failed to save content. Please try again.");
    }
  }

  const isLoading = isAdminLoading || isContentLoading;

  return (
    <div className="p-6 space-y-6" data-ocid="content-editor-page">
      <SectionHeader
        title="Content Editor"
        subtitle="Update site text and content without writing code"
        actions={
          <div className="badge-gold flex items-center gap-1.5">
            <Edit3 className="w-3 h-3" />
            Admin CMS
          </div>
        }
      />

      {/* Access gate */}
      {!isAdminLoading && !isAdmin && <AccessDenied />}

      {/* Loading */}
      {isLoading && isAdmin !== false && <EditorSkeleton />}

      {/* Editor sections */}
      {!isLoading && isAdmin && (
        <div className="space-y-6" data-ocid="content-editor-sections">
          {/* ── Hero Content ─────────────────────────────────────── */}
          <SectionCard
            icon={FileText}
            title="Hero Content"
            onSave={() =>
              save("hero", {
                heroHeadline: hero.headline,
                heroSubtext: hero.subtext,
              })
            }
            isSaving={updateMutation.isPending}
            saved={savedSections.hero}
          >
            <div className="space-y-1.5">
              <FieldLabel htmlFor="hero-headline">Hero Headline</FieldLabel>
              <Input
                id="hero-headline"
                value={hero.headline}
                onChange={(e) =>
                  setHero((p) => ({ ...p, headline: e.target.value }))
                }
                placeholder="Victorium Capital Investment Operating System"
                className={goldInput}
                data-ocid="hero.headline.input"
              />
              <p className="text-[10px] font-body text-muted-foreground">
                The main headline shown in the hero section of the investor
                portal.
              </p>
            </div>
            <div className="space-y-1.5">
              <FieldLabel htmlFor="hero-subtext">Hero Subtext</FieldLabel>
              <Textarea
                id="hero-subtext"
                value={hero.subtext}
                onChange={(e) =>
                  setHero((p) => ({ ...p, subtext: e.target.value }))
                }
                placeholder="Institutional-grade portfolio intelligence..."
                rows={2}
                className={`${goldInput} resize-none`}
                data-ocid="hero.subtext.textarea"
              />
              <p className="text-[10px] font-body text-muted-foreground">
                Supporting tagline displayed beneath the headline.
              </p>
            </div>
          </SectionCard>

          {/* ── Founder Update ────────────────────────────────────── */}
          <SectionCard
            icon={MessageSquare}
            title="Founder Update"
            onSave={() =>
              save("founder", {
                founderTitle: founder.title,
                founderDate: founder.date,
                founderBody: founder.body,
                founderMarketCommentary: founder.marketCommentary,
                founderProjectNote: founder.projectNote,
                founderHasVideo: founder.hasVideo,
              })
            }
            isSaving={updateMutation.isPending}
            saved={savedSections.founder}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <FieldLabel htmlFor="founder-title">Section Title</FieldLabel>
                <Input
                  id="founder-title"
                  value={founder.title}
                  onChange={(e) =>
                    setFounder((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="Founder Update"
                  className={goldInput}
                  data-ocid="founder.title.input"
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel htmlFor="founder-date">Date</FieldLabel>
                <Input
                  id="founder-date"
                  type="date"
                  value={founder.date}
                  onChange={(e) =>
                    setFounder((p) => ({ ...p, date: e.target.value }))
                  }
                  className={goldInput}
                  data-ocid="founder.date.input"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <FieldLabel htmlFor="founder-body">Main Message</FieldLabel>
              <Textarea
                id="founder-body"
                value={founder.body}
                onChange={(e) =>
                  setFounder((p) => ({ ...p, body: e.target.value }))
                }
                placeholder="Write your main founder message here..."
                rows={4}
                className={`${goldInput} resize-y`}
                data-ocid="founder.body.textarea"
              />
              <p className="text-[10px] font-body text-muted-foreground">
                Primary message from the founder displayed in the Founder Update
                section.
              </p>
            </div>

            <div className="space-y-1.5">
              <FieldLabel htmlFor="market-commentary">
                Market Commentary
              </FieldLabel>
              <Textarea
                id="market-commentary"
                value={founder.marketCommentary}
                onChange={(e) =>
                  setFounder((p) => ({
                    ...p,
                    marketCommentary: e.target.value,
                  }))
                }
                placeholder="Share your market observations and outlook..."
                rows={3}
                className={`${goldInput} resize-y`}
                data-ocid="founder.market-commentary.textarea"
              />
            </div>

            <div className="space-y-1.5">
              <FieldLabel htmlFor="project-note">Project Note</FieldLabel>
              <Textarea
                id="project-note"
                value={founder.projectNote}
                onChange={(e) =>
                  setFounder((p) => ({ ...p, projectNote: e.target.value }))
                }
                placeholder="Specific notes about current projects..."
                rows={2}
                className={`${goldInput} resize-y`}
                data-ocid="founder.project-note.textarea"
              />
            </div>
          </SectionCard>

          {/* ── About ─────────────────────────────────────────────── */}
          <SectionCard
            icon={FileText}
            title="About Section"
            onSave={() =>
              save("about", {
                aboutTitle: about.title,
                aboutSubtext: about.subtext,
              })
            }
            isSaving={updateMutation.isPending}
            saved={savedSections.about}
          >
            <div className="space-y-1.5">
              <FieldLabel htmlFor="about-title">About Title</FieldLabel>
              <Input
                id="about-title"
                value={about.title}
                onChange={(e) =>
                  setAbout((p) => ({ ...p, title: e.target.value }))
                }
                placeholder="About Victorium Capital"
                className={goldInput}
                data-ocid="about.title.input"
              />
            </div>
            <div className="space-y-1.5">
              <FieldLabel htmlFor="about-subtext">About Description</FieldLabel>
              <Textarea
                id="about-subtext"
                value={about.subtext}
                onChange={(e) =>
                  setAbout((p) => ({ ...p, subtext: e.target.value }))
                }
                placeholder="A private investment group focused on..."
                rows={3}
                className={`${goldInput} resize-none`}
                data-ocid="about.subtext.textarea"
              />
              <p className="text-[10px] font-body text-muted-foreground">
                Short company description shown in the About section.
              </p>
            </div>
          </SectionCard>

          {/* ── Video Update ──────────────────────────────────────── */}
          <SectionCard
            icon={Video}
            title="Video Update"
            onSave={() =>
              save("video", {
                founderHasVideo: founder.hasVideo,
              })
            }
            isSaving={updateMutation.isPending}
            saved={savedSections.video}
          >
            <div className="flex items-start gap-4">
              <div
                className="flex-1 rounded-lg p-4 space-y-1"
                style={{
                  background: "oklch(0.675 0.115 62 / 0.04)",
                  border: "1px solid oklch(0.675 0.115 62 / 0.12)",
                }}
              >
                <p className="font-display font-semibold text-foreground text-sm">
                  Video Placeholder Visibility
                </p>
                <p className="text-muted-foreground font-body text-xs leading-relaxed">
                  When enabled, a video placeholder block is shown in the
                  Founder Update section of the investor portal. Turn this off
                  to hide it until a video is ready.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2 pt-1">
                <Switch
                  id="founder-has-video"
                  checked={founder.hasVideo}
                  onCheckedChange={(checked) =>
                    setFounder((p) => ({ ...p, hasVideo: checked }))
                  }
                  style={founder.hasVideo ? { backgroundColor: GOLD } : {}}
                  data-ocid="founder.has-video.switch"
                />
                <span
                  className="text-[9px] font-display font-semibold uppercase tracking-widest"
                  style={{ color: founder.hasVideo ? GOLD : "oklch(0.45 0 0)" }}
                >
                  {founder.hasVideo ? "Shown" : "Hidden"}
                </span>
              </div>
            </div>

            {/* Preview state */}
            {founder.hasVideo && (
              <div
                className="rounded-lg flex flex-col items-center justify-center gap-3 py-8"
                style={{
                  background: "oklch(0.08 0.001 60)",
                  border: "1px dashed oklch(0.675 0.115 62 / 0.2)",
                }}
                data-ocid="video-preview-state"
              >
                <Video className="w-8 h-8 text-gold opacity-50" />
                <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-muted-foreground">
                  Video placeholder — visible to investors
                </p>
              </div>
            )}

            {!founder.hasVideo && (
              <div
                className="rounded-lg flex flex-col items-center justify-center gap-3 py-8 opacity-40"
                style={{
                  background: "oklch(0.08 0.001 60)",
                  border: "1px dashed oklch(0.45 0 0 / 0.3)",
                }}
                data-ocid="video-hidden-state"
              >
                <Video className="w-8 h-8 text-muted-foreground" />
                <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-muted-foreground">
                  Video placeholder — hidden from investors
                </p>
              </div>
            )}
          </SectionCard>

          {/* Info notice */}
          <div
            className="flex items-start gap-3 p-4 rounded-lg"
            style={{
              background: "oklch(0.675 0.115 62 / 0.04)",
              border: "1px solid oklch(0.675 0.115 62 / 0.14)",
            }}
            data-ocid="editor-info-notice"
          >
            <AlertTriangle className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-display font-semibold text-[10px] uppercase tracking-widest text-gold">
                Content Storage
              </p>
              <p className="font-body text-xs text-muted-foreground">
                Changes are saved to the backend canister. If the backend
                doesn't support site content yet, changes will be stored locally
                in this session only.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
