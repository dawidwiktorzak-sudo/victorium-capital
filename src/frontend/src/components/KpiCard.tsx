import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";

interface KpiCardProps {
  label: string;
  value: string;
  subtitle?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  trendLabel?: string;
  /** Gold value (default) or white foreground value */
  valueColor?: "gold" | "white";
  /** @deprecated kept for backward compat */
  accent?: boolean;
  className?: string;
}

export function KpiCard({
  label,
  value,
  subtitle,
  icon,
  trend,
  trendLabel,
  valueColor = "gold",
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  accent: _accent,
  className,
}: KpiCardProps) {
  const isUp = trend === "up";
  const isDown = trend === "down";

  return (
    <div
      className={cn(
        "glass-card stats-strip group min-w-0 rounded-xl",
        className,
      )}
      data-ocid="kpi-card"
    >
      {/* Icon top-right */}
      {icon && (
        <div
          className="absolute top-3 right-3 text-muted-foreground/60 group-hover:text-muted-foreground/80 transition-colors-fast"
          aria-hidden="true"
        >
          {icon}
        </div>
      )}

      {/* Value — large, overflow-safe */}
      <div className="overflow-visible break-words min-w-0 w-full">
        <span
          className={cn(
            "stats-strip-value block",
            valueColor === "white" && "stats-strip-value--white",
          )}
        >
          {value}
        </span>
      </div>

      {/* Label — muted-foreground via CSS class, never hardcoded */}
      <span className="stats-strip-label">{label}</span>

      {/* Optional subtitle */}
      {subtitle && (
        <span className="text-[0.75rem] text-muted-foreground mt-0.5 leading-snug">
          {subtitle}
        </span>
      )}

      {/* Trend indicator */}
      {trend && trend !== "neutral" && trendLabel && (
        <div
          className={cn(
            "flex items-center gap-1 text-[11px] font-display font-semibold mt-1",
            isUp && "text-[oklch(0.62_0.18_145)]",
            isDown && "text-destructive",
          )}
        >
          {isUp ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          <span>{trendLabel}</span>
        </div>
      )}
    </div>
  );
}
