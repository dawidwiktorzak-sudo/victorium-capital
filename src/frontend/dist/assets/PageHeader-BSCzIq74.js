import { j as jsxRuntimeExports, L as Link, C as COLORS, y as cn } from "./index-D0QawFnN.js";
import { A as ArrowLeft } from "./arrow-left-B6rZtesE.js";
function PageHeader({
  title,
  subtitle,
  actions,
  backLink,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("mb-8", className), "data-ocid": "page-header", children: [
    backLink && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: backLink.to,
        className: "inline-flex items-center gap-1.5 text-[12px] font-display font-semibold uppercase tracking-[0.1em] transition-colors-fast hover:text-foreground mb-4",
        style: { color: COLORS.goldDim },
        "data-ocid": "page-header.back_link",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-3.5 h-3.5" }),
          backLink.label
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-header text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-base tracking-[0.14em] uppercase whitespace-nowrap", children: title }) }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2.5 text-sm text-muted-foreground font-body text-center leading-relaxed", children: subtitle })
      ] }),
      actions && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center flex-wrap gap-2 shrink-0 self-start pt-0.5", children: actions })
    ] })
  ] });
}
export {
  PageHeader as P
};
