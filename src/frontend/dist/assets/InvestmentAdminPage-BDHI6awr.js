import { c as createLucideIcon, P as useIsAdmin, K as useListInvestments, Q as useRemoveInvestment, u as useLocale, r as reactExports, j as jsxRuntimeExports, U as Navigate, S as Skeleton, V as useAddInvestment, X as useUpdateInvestment, p as Button } from "./index-D0QawFnN.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, h as DialogDescription, i as DialogFooter } from "./dialog-BvR26wzT.js";
import { L as Label, I as Input, u as ue } from "./index-EU1M18xZ.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DdeTGl7M.js";
import { T as Textarea } from "./textarea-BusaDrqr.js";
import { R as RiskLevel } from "./backend.d-DIVzizL1.js";
import { T as TriangleAlert } from "./triangle-alert-BiVfZyPu.js";
import { T as Trash2 } from "./trash-2-CdE8W8jA.js";
import "./index-Dl0nRPPR.js";
import "./index-DaZDQ--6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const EMPTY_FORM = {
  name: "",
  description: "",
  expectedReturnPercent: "",
  timelineMonths: "",
  minimumInvestment: "",
  riskLevel: RiskLevel.Medium
};
function RiskBadge({ level }) {
  const variants = {
    Low: "bg-success/15 text-success border-success/30",
    Medium: "bg-warning/15 text-warning border-warning/30",
    High: "bg-destructive/15 text-destructive border-destructive/30"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded text-xs font-body font-medium border ${variants[level]}`,
      children: level
    }
  );
}
function validateForm(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  if (!form.description.trim()) errors.description = "Description is required";
  const ret = Number.parseFloat(form.expectedReturnPercent);
  if (Number.isNaN(ret) || ret <= 0 || ret > 100)
    errors.expectedReturnPercent = "Must be between 0 and 100";
  const months = Number.parseInt(form.timelineMonths);
  if (Number.isNaN(months) || months < 1)
    errors.timelineMonths = "Must be a positive integer";
  const minInv = Number.parseFloat(form.minimumInvestment);
  if (Number.isNaN(minInv) || minInv <= 0)
    errors.minimumInvestment = "Must be a positive number";
  return errors;
}
const goldInput = "bg-[oklch(0.09_0.002_60)] border-[oklch(0.675_0.115_62_/_0.2)] text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.675_0.115_62_/_0.65)] focus:ring-1 focus:ring-[oklch(0.675_0.115_62_/_0.25)] transition-colors duration-200";
function ProjectFormModal({
  open,
  onClose,
  editingProject
}) {
  const addMutation = useAddInvestment();
  const updateMutation = useUpdateInvestment();
  const { t } = useLocale();
  const pt = t.portal.admin;
  const [form, setForm] = reactExports.useState(
    () => editingProject ? {
      name: editingProject.name,
      description: editingProject.description,
      expectedReturnPercent: editingProject.expectedReturnPercent.toString(),
      timelineMonths: editingProject.timelineMonths.toString(),
      minimumInvestment: editingProject.minimumInvestment.toString(),
      riskLevel: editingProject.riskLevel
    } : EMPTY_FORM
  );
  const [errors, setErrors] = reactExports.useState({});
  const isEditing = editingProject !== null;
  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      expectedReturnPercent: Number.parseFloat(form.expectedReturnPercent),
      timelineMonths: BigInt(Number.parseInt(form.timelineMonths)),
      minimumInvestment: Number.parseFloat(form.minimumInvestment),
      riskLevel: form.riskLevel
    };
    try {
      if (isEditing && editingProject) {
        await updateMutation.mutateAsync({
          id: editingProject.id,
          input: { id: editingProject.id, ...payload }
        });
        ue.success("Project updated successfully");
      } else {
        await addMutation.mutateAsync(payload);
        ue.success("Project added successfully");
      }
      onClose();
    } catch {
      ue.error(`Failed to ${isEditing ? "update" : "add"} project`);
    }
  }
  const isPending = addMutation.isPending || updateMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-lg border-0 p-0 overflow-hidden",
      style: {
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.675 0.115 62 / 0.25)",
        boxShadow: "0 24px 64px oklch(0 0 0 / 0.7), 0 0 0 1px oklch(0.675 0.115 62 / 0.08)"
      },
      "data-ocid": "project-form-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-6 py-4",
            style: { borderBottom: "1px solid oklch(0.675 0.115 62 / 0.14)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-bold text-foreground text-base uppercase tracking-widest", children: isEditing ? pt.editProject : pt.addNewProject }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { className: "text-muted-foreground font-body text-xs mt-0.5", children: isEditing ? "Update the investment project details below." : "Fill in the details for the new investment project." })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-4", noValidate: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "proj-name",
                className: "text-[10px] font-display font-semibold uppercase tracking-widest text-gold",
                children: pt.projectName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "proj-name",
                value: form.name,
                onChange: (e) => set("name", e.target.value),
                placeholder: "e.g. Warsaw Tech Hub Phase II",
                className: goldInput,
                "data-ocid": "input-project-name"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs font-body", children: errors.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "proj-desc",
                className: "text-[10px] font-display font-semibold uppercase tracking-widest text-gold",
                children: pt.description
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "proj-desc",
                value: form.description,
                onChange: (e) => set("description", e.target.value),
                placeholder: "Describe the investment opportunity...",
                rows: 3,
                className: `${goldInput} resize-none`,
                "data-ocid": "input-project-description"
              }
            ),
            errors.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs font-body", children: errors.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "proj-return",
                  className: "text-[10px] font-display font-semibold uppercase tracking-widest text-gold",
                  children: pt.expectedReturnPct
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "proj-return",
                  type: "number",
                  min: "0.01",
                  max: "100",
                  step: "0.01",
                  value: form.expectedReturnPercent,
                  onChange: (e) => set("expectedReturnPercent", e.target.value),
                  placeholder: "e.g. 12.5",
                  className: goldInput,
                  "data-ocid": "input-return-percent"
                }
              ),
              errors.expectedReturnPercent && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs font-body", children: errors.expectedReturnPercent })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "proj-timeline",
                  className: "text-[10px] font-display font-semibold uppercase tracking-widest text-gold",
                  children: pt.timelineMonths
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "proj-timeline",
                  type: "number",
                  min: "1",
                  step: "1",
                  value: form.timelineMonths,
                  onChange: (e) => set("timelineMonths", e.target.value),
                  placeholder: "e.g. 24",
                  className: goldInput,
                  "data-ocid": "input-timeline-months"
                }
              ),
              errors.timelineMonths && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs font-body", children: errors.timelineMonths })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "proj-min",
                  className: "text-[10px] font-display font-semibold uppercase tracking-widest text-gold",
                  children: pt.minimumInvestment
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "proj-min",
                  type: "number",
                  min: "1",
                  step: "1",
                  value: form.minimumInvestment,
                  onChange: (e) => set("minimumInvestment", e.target.value),
                  placeholder: "e.g. 25000",
                  className: goldInput,
                  "data-ocid": "input-minimum-investment"
                }
              ),
              errors.minimumInvestment && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs font-body", children: errors.minimumInvestment })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-[10px] font-display font-semibold uppercase tracking-widest text-gold", children: pt.riskLevelLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.riskLevel,
                  onValueChange: (v) => set("riskLevel", v),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: goldInput,
                        "data-ocid": "select-risk-level",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      SelectContent,
                      {
                        style: {
                          background: "oklch(0.10 0.002 60)",
                          border: "1px solid oklch(0.675 0.115 62 / 0.25)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Low", children: pt.low }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "Medium", children: pt.medium }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "High", children: pt.high })
                        ]
                      }
                    )
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            DialogFooter,
            {
              className: "pt-2 gap-2",
              style: { borderTop: "1px solid oklch(0.675 0.115 62 / 0.1)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    disabled: isPending,
                    className: "btn-gold opacity-60 hover:opacity-100 text-sm",
                    "data-ocid": "btn-cancel-project",
                    children: t.common.cancel
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    disabled: isPending,
                    className: "btn-gold text-sm",
                    style: isPending ? { opacity: 0.6, cursor: "not-allowed" } : {
                      background: "oklch(0.675 0.115 62 / 0.1)",
                      boxShadow: "0 0 20px oklch(0.675 0.115 62 / 0.15)"
                    },
                    "data-ocid": "btn-save-project",
                    children: isPending ? isEditing ? pt.saving : pt.adding : isEditing ? t.common.save : pt.addProject
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
function DeleteDialog({
  project,
  onClose,
  onConfirm,
  isPending
}) {
  const { t } = useLocale();
  const pt = t.portal.admin;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!project, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm border-0 p-0 overflow-hidden",
      style: {
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.58 0.22 22 / 0.35)",
        boxShadow: "0 24px 64px oklch(0 0 0 / 0.7)"
      },
      "data-ocid": "delete-confirm-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-6 py-4",
            style: { borderBottom: "1px solid oklch(0.58 0.22 22 / 0.2)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-foreground flex items-center gap-2 text-sm uppercase tracking-wider", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive" }),
                pt.deleteProject
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { className: "text-muted-foreground font-body text-xs mt-0.5", children: [
                "Remove",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: project == null ? void 0 : project.name }),
                " ",
                "from the portal? This action cannot be undone."
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "px-6 py-4 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              disabled: isPending,
              className: "btn-gold text-xs",
              "data-ocid": "btn-cancel-delete",
              children: t.common.cancel
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "destructive",
              onClick: onConfirm,
              disabled: isPending,
              className: "uppercase tracking-wide text-xs font-display font-semibold",
              "data-ocid": "btn-confirm-delete",
              children: isPending ? pt.deleting : pt.deleteProject
            }
          )
        ] })
      ]
    }
  ) });
}
function TableSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "table-skeleton", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4 p-4 rounded-lg glass-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48 bg-muted/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 bg-muted/60 ml-auto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-14 bg-muted/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20 bg-muted/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16 bg-muted/60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16 bg-muted/60" })
      ]
    },
    i
  )) });
}
function InvestmentAdminPage() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: investments = [], isLoading, isError } = useListInvestments();
  const removeMutation = useRemoveInvestment();
  const { t, formatCurrency } = useLocale();
  const pt = t.portal.admin;
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editingProject, setEditingProject] = reactExports.useState(null);
  const [deletingProject, setDeletingProject] = reactExports.useState(
    null
  );
  if (!isAdminLoading && !isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/portal/projects" });
  }
  function openAddForm() {
    setEditingProject(null);
    setFormOpen(true);
  }
  function openEditForm(project) {
    setEditingProject(project);
    setFormOpen(true);
  }
  function closeForm() {
    setFormOpen(false);
    setEditingProject(null);
  }
  async function handleDelete() {
    if (!deletingProject) return;
    try {
      await removeMutation.mutateAsync(deletingProject.id);
      ue.success("Project removed successfully");
    } catch {
      ue.error("Failed to remove project");
    } finally {
      setDeletingProject(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "investment-admin-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        title: pt.pageTitle,
        subtitle: pt.pageSubtitle,
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: openAddForm,
            className: "btn-gold flex items-center gap-2 text-xs",
            "data-ocid": "btn-add-project",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-3.5 h-3.5" }),
              pt.addNewProject
            ]
          }
        )
      }
    ),
    isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-lg",
        style: {
          background: "oklch(0.58 0.22 22 / 0.08)",
          border: "1px solid oklch(0.58 0.22 22 / 0.25)"
        },
        "data-ocid": "table-error",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 shrink-0 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-destructive", children: "Failed to load investment projects. Please refresh the page." })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(TableSkeleton, {}),
    !isLoading && !isError && investments.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-5 py-20 rounded-xl",
        style: {
          border: "1px dashed oklch(0.675 0.115 62 / 0.25)",
          background: "oklch(0.10 0.002 60 / 0.5)"
        },
        "data-ocid": "empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-14 h-14 rounded-2xl flex items-center justify-center",
              style: {
                background: "oklch(0.675 0.115 62 / 0.08)",
                border: "1px solid oklch(0.675 0.115 62 / 0.2)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-7 h-7 text-gold" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground uppercase tracking-wide text-sm", children: "No investment projects yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-xs mt-1.5", children: "Add your first project to make it visible on the investor portal." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: openAddForm,
              className: "btn-gold flex items-center gap-2 text-xs",
              "data-ocid": "btn-empty-add-project",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "w-3.5 h-3.5" }),
                pt.addNewProject
              ]
            }
          )
        ]
      }
    ),
    !isLoading && !isError && investments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl overflow-hidden",
        style: {
          border: "1px solid oklch(0.675 0.115 62 / 0.18)",
          background: "oklch(0.10 0.002 60)"
        },
        "data-ocid": "projects-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "px-5 py-3 flex items-center justify-between",
              style: {
                borderBottom: "1px solid oklch(0.675 0.115 62 / 0.14)",
                background: "oklch(0.675 0.115 62 / 0.04)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs font-display uppercase tracking-widest", children: [
                  investments.length,
                  " project",
                  investments.length !== 1 ? "s" : ""
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-[10px] font-display uppercase tracking-wider text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-success/70 inline-block" }),
                    pt.low
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-warning/70 inline-block" }),
                    pt.medium
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-destructive/70 inline-block" }),
                    pt.high
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                style: {
                  borderBottom: "1px solid oklch(0.675 0.115 62 / 0.1)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-5 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60", children: pt.projectName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60", children: "Return %" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60", children: pt.riskLevelLabel }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60", children: "Min Investment" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60", children: "Timeline" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-5 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60", children: t.common.actions })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: investments.map((project, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "transition-colors duration-150",
                style: {
                  borderBottom: idx < investments.length - 1 ? "1px solid oklch(0.675 0.115 62 / 0.07)" : void 0,
                  background: idx % 2 === 1 ? "oklch(0.675 0.115 62 / 0.02)" : void 0
                },
                "data-ocid": `row-project-${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-4 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground truncate max-w-[220px] text-sm", children: project.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mt-0.5 truncate max-w-[220px]", children: project.description })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-gold font-semibold text-sm", children: [
                    project.expectedReturnPercent.toFixed(1),
                    "%"
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RiskBadge, { level: project.riskLevel }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-right font-mono text-foreground text-sm", children: formatCurrency(project.minimumInvestment) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-4 text-right font-body text-muted-foreground text-sm", children: [
                    project.timelineMonths.toString(),
                    " mo"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => openEditForm(project),
                        className: "btn-gold flex items-center gap-1.5 text-xs py-1.5 px-3",
                        "data-ocid": `btn-edit-project-${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3 h-3" }),
                          t.common.edit
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setDeletingProject(project),
                        className: "flex items-center gap-1.5 text-xs py-1.5 px-3 rounded font-display font-semibold uppercase tracking-wide transition-smooth",
                        style: {
                          border: "1px solid oklch(0.58 0.22 22 / 0.4)",
                          color: "oklch(0.58 0.22 22)",
                          background: "transparent"
                        },
                        "data-ocid": `btn-delete-project-${idx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" }),
                          "Delete"
                        ]
                      }
                    )
                  ] }) })
                ]
              },
              project.id.toString()
            )) })
          ] }) })
        ]
      }
    ),
    formOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProjectFormModal,
      {
        open: formOpen,
        onClose: closeForm,
        editingProject
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteDialog,
      {
        project: deletingProject,
        onClose: () => setDeletingProject(null),
        onConfirm: handleDelete,
        isPending: removeMutation.isPending
      }
    )
  ] });
}
export {
  InvestmentAdminPage
};
