import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
}

/**
 * Shared page content wrapper that enforces:
 * - space-y-8 vertical section rhythm
 * - pb-12 bottom padding
 * - w-full to fill the Layout container
 *
 * All pages MUST wrap their content in this component.
 */
export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <div className={cn("space-y-8 pb-12 w-full", className)}>{children}</div>
  );
}
