import { c as createLucideIcon, j as jsxRuntimeExports, y as cn, T as TrendingUp } from "./index-D0QawFnN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function KpiCard({
  label,
  value,
  subtitle,
  icon,
  trend,
  trendLabel,
  valueColor = "gold",
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  accent: _accent,
  className
}) {
  const isUp = trend === "up";
  const isDown = trend === "down";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "glass-card stats-strip group min-w-0 rounded-xl",
        className
      ),
      "data-ocid": "kpi-card",
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-3 right-3 text-muted-foreground/60 group-hover:text-muted-foreground/80 transition-colors-fast",
            "aria-hidden": "true",
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-visible break-words min-w-0 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "stats-strip-value block",
              valueColor === "white" && "stats-strip-value--white"
            ),
            children: value
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stats-strip-label", children: label }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[0.75rem] text-muted-foreground mt-0.5 leading-snug", children: subtitle }),
        trend && trend !== "neutral" && trendLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "flex items-center gap-1 text-[11px] font-display font-semibold mt-1",
              isUp && "text-[oklch(0.62_0.18_145)]",
              isDown && "text-destructive"
            ),
            children: [
              isUp ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3 h-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-3 h-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: trendLabel })
            ]
          }
        )
      ]
    }
  );
}
export {
  KpiCard as K,
  TrendingDown as T
};
