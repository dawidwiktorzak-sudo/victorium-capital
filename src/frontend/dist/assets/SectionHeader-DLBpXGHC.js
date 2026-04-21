import { j as jsxRuntimeExports, y as cn } from "./index-D0QawFnN.js";
function SectionHeader({
  title,
  subtitle,
  actions,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("mb-6", className), "data-ocid": "section-header", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-header flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-[0.8125rem] tracking-[0.14em] uppercase whitespace-nowrap text-foreground", children: title }) }),
      actions && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 flex items-center gap-2", children: actions })
    ] }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground font-body text-center leading-relaxed", children: subtitle })
  ] });
}
export {
  SectionHeader as S
};
