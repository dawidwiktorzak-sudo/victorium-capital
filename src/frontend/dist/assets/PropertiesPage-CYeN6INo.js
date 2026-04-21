import { c as createLucideIcon, u as useLocale, l as useProperties, m as useTenants, I as useAddProperty, J as useUpdateProperty, r as reactExports, j as jsxRuntimeExports, p as Button, B as Building2, S as Skeleton } from "./index-D0QawFnN.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BvR26wzT.js";
import { L as Label, I as Input, u as ue } from "./index-EU1M18xZ.js";
import { a as PropertyStatus } from "./backend.d-DIVzizL1.js";
import { P as PageHeader } from "./PageHeader-BSCzIq74.js";
import { P as Plus, S as StatusBadge } from "./StatusBadge-LcwW8Cv2.js";
import { P as Pencil } from "./pencil-CoDsv8mh.js";
import "./arrow-left-B6rZtesE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10 12h.01", key: "1kxr2c" }],
  ["path", { d: "M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14", key: "36qu9e" }],
  ["path", { d: "M2 20h20", key: "owomy5" }]
];
const DoorClosed = createLucideIcon("door-closed", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M11 20H2", key: "nlcfvz" }],
  [
    "path",
    {
      d: "M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z",
      key: "au4z13"
    }
  ],
  ["path", { d: "M11 4H8a2 2 0 0 0-2 2v14", key: "74r1mk" }],
  ["path", { d: "M14 12h.01", key: "1jfl7z" }],
  ["path", { d: "M22 20h-3", key: "vhrsz" }]
];
const DoorOpen = createLucideIcon("door-open", __iconNode);
const emptyForm = { name: "", address: "", monthlyRent: "" };
function PropertyCard({
  property,
  tenantName,
  onEdit
}) {
  const { t, formatCurrency } = useLocale();
  const isOccupied = property.status === PropertyStatus.Occupied;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-elevated rounded-lg p-5 flex flex-col gap-4 transition-smooth hover:border-accent/30",
      "data-ocid": "property-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${isOccupied ? "bg-[oklch(0.62_0.18_145_/_0.12)]" : "bg-muted/60"}`,
                children: isOccupied ? /* @__PURE__ */ jsxRuntimeExports.jsx(DoorClosed, { className: "w-4 h-4 text-[oklch(0.72_0.15_145)]" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(DoorOpen, { className: "w-4 h-4 text-muted-foreground" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground truncate", children: property.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: property.address })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: property.status, className: "shrink-0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-md p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display text-muted-foreground uppercase tracking-wider mb-1", children: t.properties.card.monthlyRent }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-bold text-gold tabular-nums", children: formatCurrency(property.monthlyRent) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 rounded-md p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display text-muted-foreground uppercase tracking-wider mb-1", children: t.properties.card.tenant }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display text-foreground truncate", children: isOccupied ? tenantName : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic text-xs", children: t.status.vacant }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end pt-1 border-t border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => onEdit(property),
            className: "gap-1.5 text-xs font-display text-muted-foreground hover:text-foreground",
            "aria-label": `${t.properties.editBtn} ${property.name}`,
            "data-ocid": "edit-property-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
              t.properties.editBtn
            ]
          }
        ) })
      ]
    }
  );
}
function PropertiesPage() {
  const { t, formatCurrency } = useLocale();
  const { data: properties = [], isLoading } = useProperties();
  const { data: tenants = [] } = useTenants();
  const addProperty = useAddProperty();
  const updateProperty = useUpdateProperty();
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editProperty, setEditProperty] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm);
  const [editForm, setEditForm] = reactExports.useState(emptyForm);
  const occupied = properties.filter(
    (p) => p.status === PropertyStatus.Occupied
  ).length;
  const vacant = properties.length - occupied;
  const totalRent = properties.reduce((acc, p) => acc + p.monthlyRent, 0n);
  const getTenantName = (p) => {
    var _a;
    if (!p.tenantId) return "";
    return ((_a = tenants.find((t2) => t2.id === p.tenantId)) == null ? void 0 : _a.name) ?? "Unknown";
  };
  async function handleAdd(e) {
    e.preventDefault();
    if (!form.name || !form.address || !form.monthlyRent) return;
    try {
      await addProperty.mutateAsync({
        name: form.name,
        address: form.address,
        monthlyRent: BigInt(Math.round(Number.parseFloat(form.monthlyRent)))
      });
      ue.success(t.properties.toastAdded(form.name));
      setAddOpen(false);
      setForm(emptyForm);
    } catch {
      ue.error(t.properties.toastAddFailed);
    }
  }
  async function handleUpdate(e) {
    e.preventDefault();
    if (!editProperty || !editForm.name || !editForm.address || !editForm.monthlyRent)
      return;
    try {
      await updateProperty.mutateAsync({
        id: editProperty.id,
        name: editForm.name,
        address: editForm.address,
        monthlyRent: BigInt(
          Math.round(Number.parseFloat(editForm.monthlyRent))
        ),
        status: editProperty.status,
        tenantId: editProperty.tenantId
      });
      ue.success(t.properties.toastUpdated);
      setEditProperty(null);
    } catch {
      ue.error(t.properties.toastUpdateFailed);
    }
  }
  function openEdit(p) {
    setEditForm({
      name: p.name,
      address: p.address,
      monthlyRent: Number(p.monthlyRent).toString()
    });
    setEditProperty(p);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "properties-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t.properties.title,
        subtitle: t.properties.subtitle,
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => setAddOpen(true),
            className: "gap-2 font-display text-sm",
            "data-ocid": "add-property-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              t.properties.addProperty
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", "data-ocid": "property-stats", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display text-muted-foreground uppercase tracking-widest", children: t.properties.stats.total }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kpi-number text-2xl text-foreground", children: properties.length }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4 h-4 text-muted-foreground mb-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: t.properties.stats.potential(formatCurrency(totalRent)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display text-muted-foreground uppercase tracking-widest", children: t.properties.stats.occupied }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kpi-number text-2xl text-[oklch(0.72_0.15_145)]", children: occupied }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DoorClosed, { className: "w-4 h-4 text-[oklch(0.62_0.18_145)] mb-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: properties.length > 0 ? t.properties.stats.occupancyRate(
          (occupied / properties.length * 100).toFixed(0)
        ) : t.properties.stats.noPropertiesYet })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display text-muted-foreground uppercase tracking-widest", children: t.properties.stats.vacant }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `kpi-number text-2xl ${vacant > 0 ? "text-gold" : "text-foreground"}`,
              children: vacant
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DoorOpen, { className: "w-4 h-4 text-muted-foreground mb-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: vacant > 0 ? t.properties.stats.availableForTenants : t.properties.stats.fullyOccupied })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-lg bg-muted/60" }, i)) }) : properties.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated rounded-lg flex flex-col items-center justify-center py-16 gap-3",
        "data-ocid": "properties-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-6 h-6 text-gold" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-display font-semibold text-foreground", children: t.properties.noProperties }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center max-w-xs", children: t.properties.noPropertiesDesc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setAddOpen(true),
              className: "gap-2 font-display mt-2",
              "data-ocid": "empty-add-property-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                t.properties.addFirstProperty
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
        "data-ocid": "properties-grid",
        children: properties.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          PropertyCard,
          {
            property: p,
            tenantName: getTenantName(p),
            onEdit: openEdit
          },
          p.id.toString()
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: addOpen, onOpenChange: setAddOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "bg-popover border-border max-w-md",
        "data-ocid": "add-property-dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: t.properties.addProperty }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAdd, className: "space-y-4 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.properties.form.propertyName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t.properties.form.propertyNamePlaceholder,
                  value: form.name,
                  onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                  className: "bg-input border-border font-display",
                  "data-ocid": "property-name-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.properties.form.address }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: t.properties.form.addressPlaceholder,
                  value: form.address,
                  onChange: (e) => setForm((f) => ({ ...f, address: e.target.value })),
                  className: "bg-input border-border font-display",
                  "data-ocid": "property-address-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.properties.form.monthlyRent }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  min: "0",
                  step: "1",
                  placeholder: t.properties.form.rentPlaceholder,
                  value: form.monthlyRent,
                  onChange: (e) => setForm((f) => ({ ...f, monthlyRent: e.target.value })),
                  className: "bg-input border-border font-mono",
                  "data-ocid": "property-rent-input"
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
                  disabled: addProperty.isPending || !form.name || !form.address || !form.monthlyRent,
                  className: "font-display",
                  "data-ocid": "add-property-submit",
                  children: addProperty.isPending ? t.properties.adding : t.properties.addProperty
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
        open: !!editProperty,
        onOpenChange: (open) => {
          if (!open) setEditProperty(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-popover border-border max-w-md",
            "data-ocid": "edit-property-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: t.properties.editProperty }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleUpdate, className: "space-y-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.properties.form.propertyName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editForm.name,
                      onChange: (e) => setEditForm((f) => ({ ...f, name: e.target.value })),
                      className: "bg-input border-border font-display",
                      "data-ocid": "edit-property-name-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.properties.form.address }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: editForm.address,
                      onChange: (e) => setEditForm((f) => ({ ...f, address: e.target.value })),
                      className: "bg-input border-border font-display",
                      "data-ocid": "edit-property-address-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.properties.form.monthlyRent }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: "0",
                      step: "1",
                      value: editForm.monthlyRent,
                      onChange: (e) => setEditForm((f) => ({ ...f, monthlyRent: e.target.value })),
                      className: "bg-input border-border font-mono",
                      "data-ocid": "edit-property-rent-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      onClick: () => setEditProperty(null),
                      className: "font-display",
                      children: t.common.cancel
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      disabled: updateProperty.isPending || !editForm.name || !editForm.address || !editForm.monthlyRent,
                      className: "font-display",
                      "data-ocid": "update-property-submit",
                      children: updateProperty.isPending ? t.properties.saving : t.common.save
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  PropertiesPage
};
