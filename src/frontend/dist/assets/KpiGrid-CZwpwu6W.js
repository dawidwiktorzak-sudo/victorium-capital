import { j as jsxRuntimeExports, y as cn } from "./index-D0QawFnN.js";
const GRID_CLASSES = {
  2: "grid grid-cols-1 sm:grid-cols-2 gap-4",
  3: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
  4: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
  5: "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4"
};
function KpiGrid({ children, cols = 4, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(GRID_CLASSES[cols], className), children });
}
export {
  KpiGrid as K
};
