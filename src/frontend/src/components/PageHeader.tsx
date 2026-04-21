import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { COLORS } from "../lib/colorConstants";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  /** Optional back link — renders a breadcrumb link above the title */
  backLink?: { to: string; label: string };
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  actions,
  backLink,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("mb-8", className)} data-ocid="page-header">
      {/* Back link / breadcrumb */}
      {backLink && (
        <Link
          to={backLink.to}
          className="inline-flex items-center gap-1.5 text-[12px] font-display font-semibold uppercase tracking-[0.1em] transition-colors-fast hover:text-foreground mb-4"
          style={{ color: COLORS.goldDim }}
          data-ocid="page-header.back_link"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {backLink.label}
        </Link>
      )}

      {/* Title row: section-header treatment + actions (badges) */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="section-header text-foreground">
            <h1 className="font-display font-bold text-base tracking-[0.14em] uppercase whitespace-nowrap">
              {title}
            </h1>
          </div>
          {subtitle && (
            <p className="mt-2.5 text-sm text-muted-foreground font-body text-center leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex items-center flex-wrap gap-2 shrink-0 self-start pt-0.5">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
