import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}

/**
 * Reusable Victorium section header:
 * - Uppercase title centered between two flanking gold gradient rules
 * - Title uses text-foreground (adapts light/dark via CSS vars)
 * - Optional subtitle below in muted-foreground
 * - Optional actions slot (right-aligned)
 * Default bottom margin is mb-6.
 */
export function SectionHeader({
  title,
  subtitle,
  actions,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-6", className)} data-ocid="section-header">
      <div className="flex items-center gap-4">
        {/* Flanking gold rule + title — text-foreground ensures light/dark contrast */}
        <div className="section-header flex-1">
          <span className="font-display font-semibold text-[0.8125rem] tracking-[0.14em] uppercase whitespace-nowrap text-foreground">
            {title}
          </span>
        </div>
        {actions && (
          <div className="shrink-0 flex items-center gap-2">{actions}</div>
        )}
      </div>
      {subtitle && (
        <p className="mt-2 text-sm text-muted-foreground font-body text-center leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
