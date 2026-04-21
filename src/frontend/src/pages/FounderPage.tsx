import { Skeleton } from "@/components/ui/skeleton";
import {
  Calendar,
  MessageSquare,
  PlayCircle,
  TrendingUp,
  User,
} from "lucide-react";
import { PageWrapper } from "../components/PageWrapper";
import { SectionHeader } from "../components/SectionHeader";
import { useSiteContent } from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";

function FounderSkeleton() {
  return (
    <div className="space-y-5 w-full" data-ocid="founder.loading_state">
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <Skeleton className="w-14 h-14 rounded-full bg-muted/40" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-24 bg-muted/40" />
            <Skeleton className="h-3 w-32 bg-muted/30" />
          </div>
          <Skeleton className="h-3 w-20 bg-muted/30 ml-auto" />
        </div>
        <Skeleton className="h-6 w-3/4 bg-muted/40 mb-4" />
        <div className="space-y-2">
          {[1, 2, 3, 4].map((k) => (
            <Skeleton key={k} className="h-3 w-full bg-muted/25" />
          ))}
          <Skeleton className="h-3 w-4/5 bg-muted/25" />
        </div>
      </div>
      {[1, 2].map((k) => (
        <div key={k} className="glass-card rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Skeleton className="w-4 h-4 rounded bg-muted/40" />
            <Skeleton className="h-3 w-32 bg-muted/40" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-full bg-muted/25" />
            <Skeleton className="h-3 w-5/6 bg-muted/25" />
            <Skeleton className="h-3 w-4/5 bg-muted/25" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FounderPage() {
  const { data: siteContent, isLoading } = useSiteContent();
  const { t } = useLocale();
  const ft = t.founder;

  const update =
    !isLoading && siteContent
      ? {
          title: siteContent.founderTitle || ft.title,
          body: siteContent.founderBody,
          marketCommentary: siteContent.founderMarketCommentary,
          projectNote: siteContent.founderProjectNote,
          hasVideo: siteContent.founderHasVideo,
          date: siteContent.founderDate || "April 14, 2026",
        }
      : null;

  return (
    <PageWrapper data-ocid="founder.page">
      <SectionHeader title={ft.title} subtitle={ft.subtitle} />

      {/* Loading state */}
      {isLoading && <FounderSkeleton />}

      {/* Empty state */}
      {!isLoading && !update && (
        <div
          className="glass-card rounded-2xl p-16 text-center"
          data-ocid="founder.empty_state"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 bg-primary/10"
            style={{ border: "1.5px solid oklch(var(--primary) / 0.20)" }}
          >
            <User className="w-7 h-7 text-gold" />
          </div>
          <p className="font-display font-bold text-foreground mb-2">
            {ft.noUpdateYet}
          </p>
          <p className="text-sm text-muted-foreground max-w-xs mx-auto">
            {ft.noUpdateDesc}
          </p>
        </div>
      )}

      {/* Content */}
      {!isLoading && update && (
        <div className="space-y-5 w-full" data-ocid="founder.content">
          {/* ── Hero Update Card ─────────────────────────────────────────── */}
          <div
            className="glass-card rounded-2xl overflow-hidden"
            style={{
              borderTop: "2px solid oklch(var(--primary) / 0.5)",
            }}
            data-ocid="founder.main_card"
          >
            <div className="p-7">
              {/* Founder identity row */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-display font-black text-xl shrink-0 text-gold"
                    style={{
                      background: "oklch(var(--primary) / 0.12)",
                      border: "2px solid oklch(var(--primary) / 0.28)",
                    }}
                  >
                    D
                  </div>
                  <div>
                    <p className="font-display font-bold text-base text-foreground leading-tight">
                      Dawid
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {ft.role}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className="badge-gold text-[9px]">
                        Victorium Capital
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] shrink-0 mt-1 text-gold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="font-display font-medium">
                    {update.date}
                  </span>
                </div>
              </div>

              {/* Gold divider */}
              <div
                className="h-px mb-6"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(var(--primary) / 0.30), oklch(var(--primary) / 0.05))",
                }}
              />

              {/* Update title */}
              <h2 className="font-display font-black text-2xl tracking-tight mb-5 text-gold">
                {update.title}
              </h2>

              {/* Body paragraphs */}
              <div className="space-y-4">
                {update.body
                  .split("\n\n")
                  .filter(Boolean)
                  .map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="text-sm leading-[1.85] text-muted-foreground font-body"
                    >
                      {paragraph}
                    </p>
                  ))}
              </div>

              {/* Signature */}
              <div
                className="mt-7 pt-5 flex items-center gap-4"
                style={{
                  borderTop: "1px solid oklch(var(--primary) / 0.12)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display font-black text-sm shrink-0 text-gold"
                  style={{
                    background: "oklch(var(--primary) / 0.12)",
                    border: "1px solid oklch(var(--primary) / 0.20)",
                  }}
                >
                  D
                </div>
                <div>
                  <p className="text-sm font-display font-bold text-gold">
                    Dawid
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {ft.managingPartner}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Market Commentary ─────────────────────────────────────────── */}
          {update.marketCommentary && (
            <div
              className="glass-card rounded-2xl p-6"
              data-ocid="founder.market_commentary"
            >
              <SectionHeader
                title={ft.marketCommentary}
                actions={
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: "oklch(var(--primary) / 0.10)",
                    }}
                  >
                    <TrendingUp className="w-4 h-4 text-gold" />
                  </div>
                }
              />
              <p className="text-sm leading-[1.85] text-muted-foreground font-body">
                {update.marketCommentary}
              </p>
            </div>
          )}

          {/* ── Project Notes ─────────────────────────────────────────────── */}
          {update.projectNote && (
            <div
              className="glass-card rounded-2xl p-6"
              data-ocid="founder.project_note"
            >
              <SectionHeader
                title={ft.projectUpdates}
                actions={
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: "oklch(var(--primary) / 0.10)",
                    }}
                  >
                    <MessageSquare className="w-4 h-4 text-gold" />
                  </div>
                }
              />
              <ul className="space-y-3">
                {update.projectNote
                  .split(". ")
                  .filter(Boolean)
                  .map((item) => (
                    <li
                      key={item.slice(0, 40)}
                      className="flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-primary" />
                      <span className="text-sm leading-[1.75] text-muted-foreground font-body">
                        {item.trim()}.
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          )}

          {/* ── Video Briefing Placeholder ─────────────────────────────────── */}
          <div
            className="glass-card rounded-2xl overflow-hidden relative cursor-pointer group"
            style={{ minHeight: "200px" }}
            data-ocid="founder.video_placeholder"
          >
            <div className="relative flex flex-col items-center justify-center gap-5 p-12 text-center">
              {/* Play button */}
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "oklch(var(--primary) / 0.12)",
                  border: "1.5px solid oklch(var(--primary) / 0.28)",
                }}
              >
                <PlayCircle className="w-8 h-8 text-gold" />
              </div>
              <div>
                <p className="font-display font-bold text-base text-foreground mb-1">
                  {update.hasVideo
                    ? ft.videoBriefingAvailable
                    : ft.videoBriefingComingSoon}
                </p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  {update.hasVideo ? ft.videoReadyDesc : ft.videoComingSoonDesc}
                </p>
              </div>
              {!update.hasVideo && (
                <span className="badge-gold text-[10px]">
                  {ft.comingNextQuarter}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
}
