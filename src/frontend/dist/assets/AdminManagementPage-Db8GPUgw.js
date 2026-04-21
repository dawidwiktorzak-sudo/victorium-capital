import { c as createLucideIcon, ah as useListAdmins, P as useIsAdmin, ai as useInitAdmins, aj as useRemoveAdmin, r as reactExports, j as jsxRuntimeExports, C as COLORS, S as Skeleton, ak as useAddAdmin, p as Button, al as Principal } from "./index-D0QawFnN.js";
import { S as SectionHeader } from "./SectionHeader-DLBpXGHC.js";
import { B as Badge } from "./badge-DUAH42l1.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, h as DialogDescription, i as DialogFooter } from "./dialog-BvR26wzT.js";
import { u as ue, L as Label, I as Input } from "./index-EU1M18xZ.js";
import { T as TriangleAlert } from "./triangle-alert-BiVfZyPu.js";
import { S as Shield } from "./shield-CA1Cljp_.js";
import { T as Trash2 } from "./trash-2-CdE8W8jA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
const GOLD = COLORS.gold;
const goldInput = "bg-[oklch(0.09_0.002_60)] border-[oklch(0.675_0.115_62_/_0.2)] text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.675_0.115_62_/_0.65)] focus:ring-1 focus:ring-[oklch(0.675_0.115_62_/_0.25)] transition-colors duration-200";
function RemoveAdminDialog({
  principal,
  onClose,
  onConfirm,
  isPending
}) {
  const short = principal ? `${principal.slice(0, 12)}...${principal.slice(-8)}` : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!principal, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-sm border-0 p-0 overflow-hidden",
      style: {
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.58 0.22 22 / 0.35)",
        boxShadow: "0 24px 64px oklch(0 0 0 / 0.7)"
      },
      "data-ocid": "remove-admin-confirm-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "px-6 py-4",
            style: { borderBottom: "1px solid oklch(0.58 0.22 22 / 0.2)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-foreground flex items-center gap-2 text-sm uppercase tracking-wider", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive" }),
                "Remove Admin"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogDescription, { className: "text-muted-foreground font-body text-xs mt-0.5", children: [
                "Remove admin access for",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: short }),
                "? They will lose all administrative privileges."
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
              "data-ocid": "btn-cancel-remove-admin",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "destructive",
              onClick: onConfirm,
              disabled: isPending,
              className: "uppercase tracking-wide text-xs font-display font-semibold",
              "data-ocid": "btn-confirm-remove-admin",
              children: isPending ? "Removing..." : "Remove Admin"
            }
          )
        ] })
      ]
    }
  ) });
}
function AddAdminForm() {
  const [value, setValue] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const addAdmin = useAddAdmin();
  async function handleAdd(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError("Principal is required");
      return;
    }
    try {
      const principal = Principal.fromText(trimmed);
      await addAdmin.mutateAsync(principal);
      ue.success("Admin added successfully");
      setValue("");
      setError("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Invalid principal";
      if (msg.includes("Invalid principal") || msg.includes("fromText")) {
        setError("Invalid principal format");
      } else {
        ue.error(msg);
        setError("");
      }
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleAdd,
      className: "rounded-xl p-5 space-y-4",
      style: {
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.675 0.115 62 / 0.18)"
      },
      "data-ocid": "add-admin-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 text-gold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-[10px] uppercase tracking-[0.18em] text-gold", children: "Grant Admin Access" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "principal-input",
              className: "text-[10px] font-display font-semibold uppercase tracking-widest text-gold/70",
              children: "Internet Identity Principal"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "principal-input",
                value,
                onChange: (e) => {
                  setValue(e.target.value);
                  if (error) setError("");
                },
                placeholder: "e.g. aaaaa-aa or 2vxsx-fae...",
                className: `${goldInput} font-mono text-sm flex-1`,
                "data-ocid": "input-new-admin-principal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: addAdmin.isPending || !value.trim(),
                className: "btn-gold text-xs shrink-0",
                style: addAdmin.isPending || !value.trim() ? { opacity: 0.4, cursor: "not-allowed" } : {},
                "data-ocid": "btn-add-admin",
                children: addAdmin.isPending ? "Adding..." : "Add Admin"
              }
            )
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs font-body", children: error }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs font-body", children: "Enter the Internet Identity principal of the user you want to grant admin access to." })
        ] })
      ]
    }
  );
}
function AdminManagementPage() {
  const { data: admins = [], isLoading, isError } = useListAdmins();
  const { data: isAdmin } = useIsAdmin();
  const initAdmins = useInitAdmins();
  const removeAdmin = useRemoveAdmin();
  const [removingPrincipal, setRemovingPrincipal] = reactExports.useState(
    null
  );
  async function handleInitAdmins() {
    try {
      await initAdmins.mutateAsync();
      ue.success("You are now an admin!");
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to initialize admins"
      );
    }
  }
  async function handleRemove() {
    if (!removingPrincipal) return;
    try {
      const principal = Principal.fromText(removingPrincipal);
      await removeAdmin.mutateAsync(principal);
      ue.success("Admin removed successfully");
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to remove admin"
      );
    } finally {
      setRemovingPrincipal(null);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "admin-management-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SectionHeader,
      {
        title: "Access Management",
        subtitle: "Control who has administrative access to the investor portal."
      }
    ),
    isError && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-lg",
        style: {
          background: "oklch(0.58 0.22 22 / 0.08)",
          border: "1px solid oklch(0.58 0.22 22 / 0.25)"
        },
        "data-ocid": "admins-error-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-5 h-5 shrink-0 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-destructive", children: "Unable to load admin list. You may not have admin privileges yet — use the Initialize button below." })
        ]
      }
    ),
    !isLoading && !isAdmin && !isError && admins.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl p-8 flex flex-col items-center gap-5",
        style: {
          border: "1px dashed oklch(0.675 0.115 62 / 0.3)",
          background: "oklch(0.10 0.002 60 / 0.5)"
        },
        "data-ocid": "init-admins-panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-16 rounded-2xl flex items-center justify-center",
              style: {
                background: "oklch(0.675 0.115 62 / 0.08)",
                border: "1px solid oklch(0.675 0.115 62 / 0.2)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-gold" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground uppercase tracking-wide text-sm", children: "No admins configured" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm max-w-sm", children: "The admin list is empty. Click below to make yourself the first admin and unlock full portal management." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleInitAdmins,
              disabled: initAdmins.isPending,
              className: "btn-gold flex items-center gap-2 text-sm",
              style: initAdmins.isPending ? { opacity: 0.6 } : {
                background: "oklch(0.675 0.115 62 / 0.1)",
                boxShadow: "0 0 24px oklch(0.675 0.115 62 / 0.15)"
              },
              "data-ocid": "btn-init-admins",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-4 h-4" }),
                initAdmins.isPending ? "Initializing..." : "Initialize — Make Me Admin"
              ]
            }
          )
        ]
      }
    ),
    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(AddAdminForm, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl overflow-hidden",
        style: {
          border: "1px solid oklch(0.675 0.115 62 / 0.18)",
          background: "oklch(0.10 0.002 60)"
        },
        "data-ocid": "admins-table",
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
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5 text-gold" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-[10px] uppercase tracking-[0.18em] text-gold", children: "Current Admins" })
                ] }),
                !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "secondary",
                    className: "font-body text-xs",
                    style: {
                      background: "oklch(0.675 0.115 62 / 0.08)",
                      color: GOLD,
                      border: "1px solid oklch(0.675 0.115 62 / 0.2)"
                    },
                    children: [
                      admins.length,
                      " ",
                      admins.length === 1 ? "admin" : "admins"
                    ]
                  }
                )
              ]
            }
          ),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", "data-ocid": "admins-skeleton", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-lg bg-muted/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 flex-1 bg-muted/60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-20 bg-muted/60" })
          ] }, i)) }),
          !isLoading && admins.length === 0 && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center gap-2 py-10 text-center",
              "data-ocid": "admins-empty",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground", children: "No admins added yet. Use the form above to grant access." })
              ]
            }
          ),
          !isLoading && admins.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "divide-y",
              style: { borderColor: "oklch(0.675 0.115 62 / 0.08)" },
              children: admins.map((principal, idx) => {
                const text = principal.toText();
                const isFirst = idx === 0;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-4 px-5 py-3.5 transition-colors duration-150 hover:bg-[oklch(0.675_0.115_62_/_0.03)]",
                    "data-ocid": `row-admin-${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                          style: {
                            background: "oklch(0.675 0.115 62 / 0.08)",
                            border: "1px solid oklch(0.675 0.115 62 / 0.18)"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-gold" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-foreground truncate", children: text }),
                        isFirst && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-display font-semibold uppercase tracking-widest mt-0.5 text-gold", children: "Owner — first admin" })
                      ] }),
                      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setRemovingPrincipal(text),
                          className: "shrink-0 flex items-center gap-1.5 text-xs py-1.5 px-3 rounded font-display font-semibold uppercase tracking-wide transition-smooth",
                          style: {
                            border: "1px solid oklch(0.58 0.22 22 / 0.4)",
                            color: "oklch(0.58 0.22 22)",
                            background: "transparent"
                          },
                          "data-ocid": `btn-remove-admin-${idx + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" }),
                            "Remove"
                          ]
                        }
                      )
                    ]
                  },
                  text
                );
              })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      RemoveAdminDialog,
      {
        principal: removingPrincipal,
        onClose: () => setRemovingPrincipal(null),
        onConfirm: handleRemove,
        isPending: removeAdmin.isPending
      }
    )
  ] });
}
export {
  AdminManagementPage
};
