import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Columns = 2 | 3 | 4 | 5;

interface KpiGridProps {
  children: ReactNode;
  cols?: Columns;
  className?: string;
}

const GRID_CLASSES: Record<Columns, string> = {
  2: "grid grid-cols-1 sm:grid-cols-2 gap-4",
  3: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
  4: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
  5: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4",
};

/**
 * Standardized KPI grid wrapper.
 * All KPI card rows across all pages use this component.
 * - cols=4 (default): 1 → 2 → 4 columns
 * - cols=3: 1 → 2 → 3 columns
 * - cols=2: 1 → 2 columns
 * - cols=5: 2 → 3 → 5 columns
 */
export function KpiGrid({ children, cols = 4, className }: KpiGridProps) {
  return <div className={cn(GRID_CLASSES[cols], className)}>{children}</div>;
}
