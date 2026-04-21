import { c as createLucideIcon, u as useLocale, j as jsxRuntimeExports, y as cn } from "./index-D0QawFnN.js";
import { a as PropertyStatus, P as PaymentStatus } from "./backend.d-DIVzizL1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
const paymentStyle = {
  [PaymentStatus.Received]: {
    dot: "bg-[oklch(0.62_0.18_145)]",
    bg: "bg-[oklch(0.62_0.18_145_/_0.12)]",
    border: "border-[oklch(0.62_0.18_145_/_0.3)]",
    text: "text-[oklch(0.72_0.15_145)]"
  },
  [PaymentStatus.Pending]: {
    dot: "bg-[oklch(0.68_0.17_70)]",
    bg: "bg-[oklch(0.68_0.17_70_/_0.12)]",
    border: "border-[oklch(0.68_0.17_70_/_0.3)]",
    text: "text-[oklch(0.68_0.17_70)]"
  },
  [PaymentStatus.Overdue]: {
    dot: "bg-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    text: "text-destructive"
  }
};
const propertyStyle = {
  [PropertyStatus.Occupied]: {
    dot: "bg-[oklch(0.62_0.18_145)]",
    bg: "bg-[oklch(0.62_0.18_145_/_0.12)]",
    border: "border-[oklch(0.62_0.18_145_/_0.3)]",
    text: "text-[oklch(0.72_0.15_145)]"
  },
  [PropertyStatus.Vacant]: {
    dot: "bg-muted-foreground/50",
    bg: "bg-muted/40",
    border: "border-muted-foreground/20",
    text: "text-muted-foreground"
  }
};
const genericStyle = {
  Active: {
    dot: "bg-[oklch(0.62_0.18_145)]",
    bg: "bg-[oklch(0.62_0.18_145_/_0.12)]",
    border: "border-[oklch(0.62_0.18_145_/_0.3)]",
    text: "text-[oklch(0.72_0.15_145)]"
  },
  Inactive: {
    dot: "bg-muted-foreground/50",
    bg: "bg-muted/40",
    border: "border-muted-foreground/20",
    text: "text-muted-foreground"
  },
  Stabilized: {
    dot: "bg-[oklch(0.62_0.18_145)]",
    bg: "bg-[oklch(0.62_0.18_145_/_0.12)]",
    border: "border-[oklch(0.62_0.18_145_/_0.3)]",
    text: "text-[oklch(0.72_0.15_145)]"
  },
  UnderAcquisition: {
    dot: "bg-[oklch(0.675_0.115_62)]",
    bg: "bg-[oklch(0.675_0.115_62_/_0.12)]",
    border: "border-[oklch(0.675_0.115_62_/_0.3)]",
    text: "text-[oklch(0.675_0.115_62)]"
  },
  ActiveRenovation: {
    dot: "bg-[oklch(0.68_0.17_70)]",
    bg: "bg-[oklch(0.68_0.17_70_/_0.12)]",
    border: "border-[oklch(0.68_0.17_70_/_0.3)]",
    text: "text-[oklch(0.68_0.17_70)]"
  },
  UnderConstruction: {
    dot: "bg-[oklch(0.55_0.15_250)]",
    bg: "bg-[oklch(0.55_0.15_250_/_0.12)]",
    border: "border-[oklch(0.55_0.15_250_/_0.3)]",
    text: "text-[oklch(0.55_0.15_250)]"
  },
  ExitCandidate: {
    dot: "bg-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    text: "text-destructive"
  },
  PlannedPipeline: {
    dot: "bg-muted-foreground/50",
    bg: "bg-muted/40",
    border: "border-muted-foreground/20",
    text: "text-muted-foreground"
  }
};
const fallbackStyle = {
  dot: "bg-muted-foreground/50",
  bg: "bg-muted/40",
  border: "border-muted-foreground/20",
  text: "text-muted-foreground"
};
function StatusBadge({ status, className }) {
  const { t } = useLocale();
  const labelMap = {
    [PaymentStatus.Received]: t.status.received,
    [PaymentStatus.Pending]: t.status.pending,
    [PaymentStatus.Overdue]: t.status.overdue,
    [PropertyStatus.Occupied]: t.status.occupied,
    [PropertyStatus.Vacant]: t.status.vacant,
    Active: t.status.active,
    Inactive: t.status.inactive,
    Stabilized: "Stabilized",
    UnderAcquisition: "Acquisition",
    ActiveRenovation: "Renovation",
    UnderConstruction: "Construction",
    ExitCandidate: "Exit Candidate",
    PlannedPipeline: "Pipeline"
  };
  const style = paymentStyle[status] ?? propertyStyle[status] ?? genericStyle[status] ?? fallbackStyle;
  const label = labelMap[status] ?? String(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md",
        "text-[11px] font-display font-semibold border",
        style.bg,
        style.border,
        style.text,
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("w-1.5 h-1.5 rounded-full shrink-0", style.dot) }),
        label
      ]
    }
  );
}
export {
  Plus as P,
  StatusBadge as S
};
