import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports, t as useComposedRefs, v as composeEventHandlers, w as createSlottable, x as createContextScope, y as cn, z as buttonVariants, u as useLocale, m as useTenants, l as useProperties, A as useAddTenant, E as useUpdateTenant, F as useDeactivateTenant, p as Button, S as Skeleton, q as ChevronRight, s as ChevronDown, H as usePaymentsByTenant } from "./index-D0QawFnN.js";
import { R as Root, W as WarningProvider, C as Content, T as Title, d as Description, e as Close, f as createDialogScope, P as Portal, O as Overlay, g as Trigger, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BvR26wzT.js";
import { I as Input, L as Label, u as ue } from "./index-EU1M18xZ.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp } from "./select-DdeTGl7M.js";
import { P as PageHeader } from "./PageHeader-BSCzIq74.js";
import { P as Plus, S as StatusBadge } from "./StatusBadge-LcwW8Cv2.js";
import { D as Download } from "./download-_l9jhuY4.js";
import { P as Pencil } from "./pencil-CoDsv8mh.js";
import { C as ChevronLeft, a as ChevronsUpDown } from "./chevrons-up-down-DCDZKCli.js";
import "./index-Dl0nRPPR.js";
import "./index-DaZDQ--6.js";
import "./arrow-left-B6rZtesE.js";
import "./backend.d-DIVzizL1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
  ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
];
const UserX = createLucideIcon("user-x", __iconNode);
var ROOT_NAME = "AlertDialog";
var [createAlertDialogContext] = createContextScope(ROOT_NAME, [
  createDialogScope
]);
var useDialogScope = createDialogScope();
var AlertDialog$1 = (props) => {
  const { __scopeAlertDialog, ...alertDialogProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { ...dialogScope, ...alertDialogProps, modal: true });
};
AlertDialog$1.displayName = ROOT_NAME;
var TRIGGER_NAME = "AlertDialogTrigger";
var AlertDialogTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...triggerProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { ...dialogScope, ...triggerProps, ref: forwardedRef });
  }
);
AlertDialogTrigger.displayName = TRIGGER_NAME;
var PORTAL_NAME = "AlertDialogPortal";
var AlertDialogPortal$1 = (props) => {
  const { __scopeAlertDialog, ...portalProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...dialogScope, ...portalProps });
};
AlertDialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "AlertDialogOverlay";
var AlertDialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...overlayProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, { ...dialogScope, ...overlayProps, ref: forwardedRef });
  }
);
AlertDialogOverlay$1.displayName = OVERLAY_NAME;
var CONTENT_NAME = "AlertDialogContent";
var [AlertDialogContentProvider, useAlertDialogContentContext] = createAlertDialogContext(CONTENT_NAME);
var Slottable = createSlottable("AlertDialogContent");
var AlertDialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, children, ...contentProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const cancelRef = reactExports.useRef(null);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      WarningProvider,
      {
        contentName: CONTENT_NAME,
        titleName: TITLE_NAME,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogContentProvider, { scope: __scopeAlertDialog, cancelRef, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Content,
          {
            role: "alertdialog",
            ...dialogScope,
            ...contentProps,
            ref: composedRefs,
            onOpenAutoFocus: composeEventHandlers(contentProps.onOpenAutoFocus, (event) => {
              var _a;
              event.preventDefault();
              (_a = cancelRef.current) == null ? void 0 : _a.focus({ preventScroll: true });
            }),
            onPointerDownOutside: (event) => event.preventDefault(),
            onInteractOutside: (event) => event.preventDefault(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Slottable, { children }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef })
            ]
          }
        ) })
      }
    );
  }
);
AlertDialogContent$1.displayName = CONTENT_NAME;
var TITLE_NAME = "AlertDialogTitle";
var AlertDialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...titleProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Title, { ...dialogScope, ...titleProps, ref: forwardedRef });
  }
);
AlertDialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "AlertDialogDescription";
var AlertDialogDescription$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeAlertDialog, ...descriptionProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Description, { ...dialogScope, ...descriptionProps, ref: forwardedRef });
});
AlertDialogDescription$1.displayName = DESCRIPTION_NAME;
var ACTION_NAME = "AlertDialogAction";
var AlertDialogAction$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...actionProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...actionProps, ref: forwardedRef });
  }
);
AlertDialogAction$1.displayName = ACTION_NAME;
var CANCEL_NAME = "AlertDialogCancel";
var AlertDialogCancel$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...cancelProps } = props;
    const { cancelRef } = useAlertDialogContentContext(CANCEL_NAME, __scopeAlertDialog);
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const ref = useComposedRefs(forwardedRef, cancelRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...cancelProps, ref });
  }
);
AlertDialogCancel$1.displayName = CANCEL_NAME;
var DescriptionWarning = ({ contentRef }) => {
  const MESSAGE = `\`${CONTENT_NAME}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${CONTENT_NAME}\` by passing a \`${DESCRIPTION_NAME}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${CONTENT_NAME}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  reactExports.useEffect(() => {
    var _a;
    const hasDescription = document.getElementById(
      (_a = contentRef.current) == null ? void 0 : _a.getAttribute("aria-describedby")
    );
    if (!hasDescription) console.warn(MESSAGE);
  }, [MESSAGE, contentRef]);
  return null;
};
var Root2 = AlertDialog$1;
var Portal2 = AlertDialogPortal$1;
var Overlay2 = AlertDialogOverlay$1;
var Content2 = AlertDialogContent$1;
var Action = AlertDialogAction$1;
var Cancel = AlertDialogCancel$1;
var Title2 = AlertDialogTitle$1;
var Description2 = AlertDialogDescription$1;
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay2,
    {
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function AlertDialogContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2,
      {
        "data-slot": "alert-dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
}
function AlertDialogHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function AlertDialogFooter({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function AlertDialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title2,
    {
      "data-slot": "alert-dialog-title",
      className: cn("text-lg font-semibold", className),
      ...props
    }
  );
}
function AlertDialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description2,
    {
      "data-slot": "alert-dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function AlertDialogAction({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Action,
    {
      className: cn(buttonVariants(), className),
      ...props
    }
  );
}
function AlertDialogCancel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cancel,
    {
      className: cn(buttonVariants({ variant: "outline" }), className),
      ...props
    }
  );
}
const PAGE_SIZE = 8;
function SortIcon({ active, dir }) {
  if (!active)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronsUpDown, { className: "w-3 h-3 text-muted-foreground" });
  return dir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3 text-gold" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3 text-gold" });
}
const emptyForm = {
  name: "",
  email: "",
  phone: "",
  propertyId: "",
  moveInDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
};
function TenantPaymentHistory({ tenantId }) {
  const { t, formatCurrencyCents, formatDate } = useLocale();
  const { data: payments = [], isLoading } = usePaymentsByTenant(tenantId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded bg-muted/60" });
  if (payments.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-4", children: t.tenants.noPaymentHistory });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          scope: "col",
          className: "text-left py-2 text-muted-foreground font-display uppercase tracking-wider",
          children: t.common.date
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          scope: "col",
          className: "text-right py-2 text-muted-foreground font-display uppercase tracking-wider",
          children: t.common.amount
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          scope: "col",
          className: "text-left py-2 pl-4 text-muted-foreground font-display uppercase tracking-wider",
          children: t.common.status
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [...payments].sort((a, b) => Number(b.date) - Number(a.date)).slice(0, 8).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 text-muted-foreground", children: formatDate(p.date) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 text-right font-mono text-gold tabular-nums", children: formatCurrencyCents(p.amount) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pl-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: p.status }) })
    ] }, p.id.toString())) })
  ] }) });
}
function TenantsPage() {
  const { t, formatDate } = useLocale();
  const { data: tenants = [], isLoading } = useTenants();
  const { data: properties = [] } = useProperties();
  const addTenant = useAddTenant();
  const updateTenant = useUpdateTenant();
  const deactivateTenant = useDeactivateTenant();
  const [sortKey, setSortKey] = reactExports.useState("name");
  const [sortDir, setSortDir] = reactExports.useState("asc");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [currentPage, setCurrentPage] = reactExports.useState(1);
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editTenant, setEditTenant] = reactExports.useState(null);
  const [detailTenant, setDetailTenant] = reactExports.useState(null);
  const [deactivateTarget, setDeactivateTarget] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm);
  const [editForm, setEditForm] = reactExports.useState(emptyForm);
  const propMap = reactExports.useMemo(
    () => new Map(properties.map((p) => [p.id.toString(), p.name])),
    [properties]
  );
  const getPropertyName = (id) => propMap.get(id.toString()) ?? "—";
  const sortedAndFiltered = reactExports.useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const getProp = (id) => propMap.get(id.toString()) ?? "—";
    const filtered = tenants.filter((ten) => {
      if (statusFilter === "active" && !ten.active) return false;
      if (statusFilter === "inactive" && ten.active) return false;
      if (query) {
        const propName = getProp(ten.propertyId).toLowerCase();
        const nameMatch = ten.name.toLowerCase().includes(query);
        const propMatch = propName.includes(query);
        if (!nameMatch && !propMatch) return false;
      }
      return true;
    });
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else if (sortKey === "property")
        cmp = getProp(a.propertyId).localeCompare(getProp(b.propertyId));
      else if (sortKey === "moveIn")
        cmp = Number(a.moveInDate) - Number(b.moveInDate);
      else if (sortKey === "status")
        cmp = (a.active ? 0 : 1) - (b.active ? 0 : 1);
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [tenants, sortKey, sortDir, searchQuery, statusFilter, propMap]);
  const totalPages = Math.max(
    1,
    Math.ceil(sortedAndFiltered.length / PAGE_SIZE)
  );
  const pagedTenants = sortedAndFiltered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );
  function resetPage() {
    setCurrentPage(1);
  }
  function handleSort(key) {
    if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }
  function handleSearch(value) {
    setSearchQuery(value);
    resetPage();
  }
  function handleStatusFilter(value) {
    setStatusFilter(value);
    resetPage();
  }
  function handleExportCSV() {
    const headers = [
      t.tenants.csv.name,
      t.tenants.csv.email,
      t.tenants.csv.phone,
      t.tenants.csv.property,
      t.tenants.csv.moveInDate,
      t.tenants.csv.status
    ];
    const rows = sortedAndFiltered.map((ten) => {
      const rawMs = Number(ten.moveInDate);
      const dateMs = rawMs > 1e12 ? rawMs / 1e6 : rawMs;
      const d = new Date(dateMs);
      const dateStr = Number.isNaN(d.getTime()) ? "" : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      return [
        `"${ten.name.replace(/"/g, '""')}"`,
        `"${ten.email.replace(/"/g, '""')}"`,
        `"${ten.phone.replace(/"/g, '""')}"`,
        `"${getPropertyName(ten.propertyId).replace(/"/g, '""')}"`,
        dateStr,
        ten.active ? t.status.active : t.status.inactive
      ].join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tenants-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    ue.success(t.tenants.toastCsvExported);
  }
  async function handleAdd(e) {
    e.preventDefault();
    if (!form.name || !form.propertyId) return;
    try {
      await addTenant.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        propertyId: BigInt(form.propertyId),
        moveInDate: BigInt(new Date(form.moveInDate).getTime())
      });
      ue.success(t.tenants.toastAdded(form.name));
      setAddOpen(false);
      setForm(emptyForm);
    } catch {
      ue.error(t.tenants.toastAddFailed);
    }
  }
  async function handleUpdate(e) {
    e.preventDefault();
    if (!editTenant || !editForm.name || !editForm.propertyId) return;
    try {
      await updateTenant.mutateAsync({
        id: editTenant.id,
        name: editForm.name,
        email: editForm.email,
        phone: editForm.phone,
        propertyId: BigInt(editForm.propertyId),
        moveInDate: BigInt(new Date(editForm.moveInDate).getTime())
      });
      ue.success(t.tenants.toastUpdated);
      setEditTenant(null);
      if ((detailTenant == null ? void 0 : detailTenant.id) === editTenant.id) setDetailTenant(null);
    } catch {
      ue.error(t.tenants.toastUpdateFailed);
    }
  }
  async function handleDeactivate() {
    if (!deactivateTarget) return;
    try {
      await deactivateTenant.mutateAsync(deactivateTarget.id);
      ue.success(t.tenants.toastDeactivated(deactivateTarget.name));
      setDeactivateTarget(null);
      if ((detailTenant == null ? void 0 : detailTenant.id) === deactivateTarget.id) setDetailTenant(null);
    } catch {
      ue.error(t.tenants.toastDeactivateFailed);
    }
  }
  function openEdit(ten) {
    setEditForm({
      name: ten.name,
      email: ten.email,
      phone: ten.phone,
      propertyId: ten.propertyId.toString(),
      moveInDate: new Date(Number(ten.moveInDate) / 1e6).toISOString().split("T")[0]
    });
    setEditTenant(ten);
  }
  const activeTenants = tenants.filter((ten) => ten.active).length;
  const statusFilterBtns = [
    { key: "all", label: t.tenants.filters.all },
    { key: "active", label: t.tenants.filters.active },
    { key: "inactive", label: t.tenants.filters.inactive }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "tenants-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t.tenants.title,
        subtitle: t.tenants.subtitle(activeTenants, properties.length),
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              onClick: handleExportCSV,
              className: "gap-2 font-display text-sm text-muted-foreground hover:text-foreground",
              disabled: sortedAndFiltered.length === 0,
              "data-ocid": "export-csv-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                t.tenants.exportCsv
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setAddOpen(true),
              className: "gap-2 font-display text-sm",
              "data-ocid": "add-tenant-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                t.tenants.addTenant
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-start sm:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-0 max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: searchQuery,
            onChange: (e) => handleSearch(e.target.value),
            placeholder: t.tenants.searchPlaceholder,
            className: "pl-9 bg-input border-border font-display focus-visible:ring-gold focus-visible:ring-1 focus-visible:border-gold",
            "data-ocid": "tenant-search-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "fieldset",
        {
          className: "flex items-center rounded-md border border-border overflow-hidden shrink-0",
          "aria-label": t.tenants.filterByStatus,
          "data-ocid": "tenant-status-filter",
          children: statusFilterBtns.map(({ key, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => handleStatusFilter(key),
              className: `px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider transition-colors border-r border-border last:border-r-0 ${statusFilter === key ? "bg-gold text-[#0a0a0a]" : "text-muted-foreground hover:text-foreground hover:bg-muted/40"}`,
              "data-ocid": `status-filter-${key}`,
              children: label
            },
            key
          ))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated rounded-lg overflow-hidden",
        "data-ocid": "tenants-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleSort("name"),
                      className: "flex items-center gap-1 cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.tenants.columns.name,
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { active: sortKey === "name", dir: sortDir })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider",
                  children: t.tenants.columns.contact
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleSort("property"),
                      className: "flex items-center gap-1 cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.tenants.columns.property,
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { active: sortKey === "property", dir: sortDir })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleSort("moveIn"),
                      className: "flex items-center gap-1 cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.tenants.columns.moveIn,
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { active: sortKey === "moveIn", dir: sortDir })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleSort("status"),
                      className: "flex items-center gap-1 cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.tenants.columns.status,
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { active: sortKey === "status", dir: sortDir })
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  scope: "col",
                  className: "px-4 py-3 w-24 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider",
                  children: t.tenants.columns.actions
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", colSpan: 6, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full rounded bg-muted/60" }) }) }, i)) : pagedTenants.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 6,
                className: "px-5 py-12 text-center text-muted-foreground text-sm font-display",
                "data-ocid": "tenants-empty-state",
                children: searchQuery || statusFilter !== "all" ? t.tenants.noResults : t.tenants.noTenants
              }
            ) }) : pagedTenants.map((ten, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: `border-b border-border/50 hover:bg-muted/30 transition-colors-fast cursor-pointer ${i % 2 === 0 ? "" : "bg-muted/10"}`,
                onClick: () => setDetailTenant(ten),
                onKeyDown: (e) => {
                  if (e.key === "Enter") setDetailTenant(ten);
                },
                tabIndex: 0,
                "data-ocid": "tenant-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-display font-semibold text-foreground", children: ten.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3 h-3 shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[180px]", children: ten.email })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3 shrink-0" }),
                      ten.phone
                    ] })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground", children: getPropertyName(ten.propertyId) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground", children: formatDate(ten.moveInDate) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    StatusBadge,
                    {
                      status: ten.active ? "Active" : "Inactive"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-1 justify-end",
                      onClick: (e) => e.stopPropagation(),
                      onKeyDown: (e) => e.stopPropagation(),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "w-7 h-7 text-muted-foreground hover:text-foreground",
                            onClick: (e) => {
                              e.stopPropagation();
                              openEdit(ten);
                            },
                            "aria-label": t.common.edit,
                            "data-ocid": "edit-tenant-btn",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                          }
                        ),
                        ten.active && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "w-7 h-7 text-muted-foreground hover:text-destructive",
                            onClick: (e) => {
                              e.stopPropagation();
                              setDeactivateTarget(ten);
                            },
                            "aria-label": t.common.deactivate,
                            "data-ocid": "deactivate-tenant-btn",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-3.5 h-3.5" })
                          }
                        )
                      ]
                    }
                  ) })
                ]
              },
              ten.id.toString()
            )) })
          ] }) }),
          !isLoading && sortedAndFiltered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-4 py-3 border-t border-border bg-muted/10",
              "data-ocid": "pagination-bar",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-display", children: t.tenants.pagination.showing(
                  Math.min(
                    (currentPage - 1) * PAGE_SIZE + 1,
                    sortedAndFiltered.length
                  ),
                  Math.min(currentPage * PAGE_SIZE, sortedAndFiltered.length),
                  sortedAndFiltered.length
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "w-7 h-7 text-muted-foreground hover:text-gold disabled:opacity-30",
                      onClick: () => setCurrentPage((p) => Math.max(1, p - 1)),
                      disabled: currentPage === 1,
                      "aria-label": t.tenants.pagination.previous,
                      "data-ocid": "pagination-prev",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-display font-semibold text-gold px-2", children: [
                    currentPage,
                    " / ",
                    totalPages
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "w-7 h-7 text-muted-foreground hover:text-gold disabled:opacity-30",
                      onClick: () => setCurrentPage((p) => Math.min(totalPages, p + 1)),
                      disabled: currentPage === totalPages,
                      "aria-label": t.tenants.pagination.next,
                      "data-ocid": "pagination-next",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                    }
                  )
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!detailTenant,
        onOpenChange: (open) => {
          if (!open) setDetailTenant(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-popover border-border max-w-lg",
            "data-ocid": "tenant-detail-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-foreground flex items-center gap-2", children: [
                detailTenant == null ? void 0 : detailTenant.name,
                (detailTenant == null ? void 0 : detailTenant.active) && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: "Active" })
              ] }) }),
              detailTenant && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-md p-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display text-muted-foreground uppercase tracking-wider mb-1", children: t.tenants.detail.email }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground break-all", children: detailTenant.email })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-md p-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display text-muted-foreground uppercase tracking-wider mb-1", children: t.tenants.detail.phone }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: detailTenant.phone })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-md p-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display text-muted-foreground uppercase tracking-wider mb-1", children: t.tenants.detail.property }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: getPropertyName(detailTenant.propertyId) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-md p-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display text-muted-foreground uppercase tracking-wider mb-1", children: t.tenants.detail.moveInDate }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground", children: formatDate(detailTenant.moveInDate) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: t.tenants.paymentHistory }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TenantPaymentHistory, { tenantId: detailTenant.id })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end pt-1 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => openEdit(detailTenant),
                      className: "gap-1.5 font-display",
                      "data-ocid": "detail-edit-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                        " ",
                        t.common.edit
                      ]
                    }
                  ),
                  detailTenant.active && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => {
                        setDeactivateTarget(detailTenant);
                        setDetailTenant(null);
                      },
                      className: "gap-1.5 font-display text-destructive hover:text-destructive hover:bg-destructive/10",
                      "data-ocid": "detail-deactivate-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-3.5 h-3.5" }),
                        " ",
                        t.common.deactivate
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: addOpen, onOpenChange: setAddOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "bg-popover border-border max-w-md",
        "data-ocid": "add-tenant-dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: t.tenants.addTenant }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAdd, className: "space-y-4 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.tenants.form.fullName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t.tenants.form.namePlaceholder,
                  value: form.name,
                  onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                  className: "bg-input border-border font-display",
                  "data-ocid": "tenant-name-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.common.email }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "email",
                    placeholder: t.tenants.form.emailPlaceholder,
                    value: form.email,
                    onChange: (e) => setForm((f) => ({ ...f, email: e.target.value })),
                    className: "bg-input border-border font-display",
                    "data-ocid": "tenant-email-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.common.phone }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "tel",
                    placeholder: t.tenants.form.phonePlaceholder,
                    value: form.phone,
                    onChange: (e) => setForm((f) => ({ ...f, phone: e.target.value })),
                    className: "bg-input border-border font-display",
                    "data-ocid": "tenant-phone-input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.tenants.form.property }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.propertyId,
                  onValueChange: (v) => setForm((f) => ({ ...f, propertyId: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "bg-input border-border font-display",
                        "data-ocid": "tenant-property-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t.tenants.form.assignProperty })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-popover border-border", children: properties.filter((p) => !p.tenantId).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectItem,
                      {
                        value: p.id.toString(),
                        className: "font-display",
                        children: p.name
                      },
                      p.id.toString()
                    )) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.tenants.form.moveInDate }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: form.moveInDate,
                  onChange: (e) => setForm((f) => ({ ...f, moveInDate: e.target.value })),
                  className: "bg-input border-border font-display",
                  "data-ocid": "tenant-movein-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  onClick: () => setAddOpen(false),
                  className: "font-display",
                  children: t.common.cancel
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: addTenant.isPending || !form.name || !form.propertyId,
                  className: "font-display",
                  "data-ocid": "add-tenant-submit",
                  children: addTenant.isPending ? t.tenants.adding : t.tenants.addTenant
                }
              )
            ] })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!editTenant,
        onOpenChange: (open) => {
          if (!open) setEditTenant(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-popover border-border max-w-md",
            "data-ocid": "edit-tenant-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: t.tenants.editTenant }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleUpdate, className: "space-y-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.tenants.form.fullName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editForm.name,
                      onChange: (e) => setEditForm((f) => ({ ...f, name: e.target.value })),
                      className: "bg-input border-border font-display",
                      "data-ocid": "edit-tenant-name-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.common.email }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "email",
                        value: editForm.email,
                        onChange: (e) => setEditForm((f) => ({ ...f, email: e.target.value })),
                        className: "bg-input border-border font-display",
                        "data-ocid": "edit-tenant-email-input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.common.phone }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        type: "tel",
                        value: editForm.phone,
                        onChange: (e) => setEditForm((f) => ({ ...f, phone: e.target.value })),
                        className: "bg-input border-border font-display",
                        "data-ocid": "edit-tenant-phone-input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.common.property }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: editForm.propertyId,
                      onValueChange: (v) => setEditForm((f) => ({ ...f, propertyId: v })),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "bg-input border-border font-display",
                            "data-ocid": "edit-tenant-property-select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-popover border-border", children: properties.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectItem,
                          {
                            value: p.id.toString(),
                            className: "font-display",
                            children: p.name
                          },
                          p.id.toString()
                        )) })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.tenants.form.moveInDate }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "date",
                      value: editForm.moveInDate,
                      onChange: (e) => setEditForm((f) => ({ ...f, moveInDate: e.target.value })),
                      className: "bg-input border-border font-display",
                      "data-ocid": "edit-tenant-movein-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      onClick: () => setEditTenant(null),
                      className: "font-display",
                      children: t.common.cancel
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: updateTenant.isPending || !editForm.name || !editForm.propertyId,
                      className: "font-display",
                      "data-ocid": "update-tenant-submit",
                      children: updateTenant.isPending ? t.tenants.saving : t.common.save
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: !!deactivateTarget,
        onOpenChange: (open) => {
          if (!open) setDeactivateTarget(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AlertDialogContent,
          {
            className: "bg-popover border-border",
            "data-ocid": "deactivate-confirm-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "font-display text-foreground", children: t.tenants.deactivateTenant }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { className: "text-muted-foreground", children: t.tenants.deactivateConfirm.description(
                  (deactivateTarget == null ? void 0 : deactivateTarget.name) ?? ""
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogCancel,
                  {
                    className: "font-display",
                    "data-ocid": "deactivate-cancel-btn",
                    children: t.common.cancel
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AlertDialogAction,
                  {
                    onClick: handleDeactivate,
                    className: "bg-destructive text-destructive-foreground hover:bg-destructive/90 font-display",
                    "data-ocid": "deactivate-confirm-btn",
                    children: deactivateTenant.isPending ? t.tenants.deactivating : t.common.deactivate
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  TenantsPage
};
