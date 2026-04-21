import { u as useLocale, k as usePayments, l as useProperties, m as useTenants, n as useAddPayment, o as useUpdatePaymentStatus, r as reactExports, j as jsxRuntimeExports, p as Button, S as Skeleton, q as ChevronRight, s as ChevronDown } from "./index-D0QawFnN.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BvR26wzT.js";
import { I as Input, L as Label, u as ue } from "./index-EU1M18xZ.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, C as ChevronUp } from "./select-DdeTGl7M.js";
import { P as PaymentStatus } from "./backend.d-DIVzizL1.js";
import { P as PageHeader } from "./PageHeader-BSCzIq74.js";
import { P as Plus, S as StatusBadge } from "./StatusBadge-LcwW8Cv2.js";
import { D as Download } from "./download-_l9jhuY4.js";
import { C as ChevronLeft, a as ChevronsUpDown } from "./chevrons-up-down-DCDZKCli.js";
import "./index-Dl0nRPPR.js";
import "./index-DaZDQ--6.js";
import "./arrow-left-B6rZtesE.js";
const PAGE_SIZE = 10;
function SortIcon({ active, dir }) {
  if (!active)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronsUpDown, { className: "w-3 h-3 text-muted-foreground" });
  return dir === "asc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3 text-gold" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3 text-gold" });
}
function RevenuePage() {
  const { t, formatCurrencyCents, formatDate } = useLocale();
  const { data: payments = [], isLoading } = usePayments();
  const { data: properties = [] } = useProperties();
  const { data: tenants = [] } = useTenants();
  const addPayment = useAddPayment();
  const updateStatus = useUpdatePaymentStatus();
  const STATUS_FILTERS = [
    { value: "All", label: t.revenue.filters.all },
    { value: PaymentStatus.Received, label: t.revenue.filters.received },
    { value: PaymentStatus.Pending, label: t.revenue.filters.pending },
    { value: PaymentStatus.Overdue, label: t.revenue.filters.overdue }
  ];
  const [statusFilter, setStatusFilter] = reactExports.useState("All");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [sortKey, setSortKey] = reactExports.useState("date");
  const [sortDir, setSortDir] = reactExports.useState("desc");
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editPayment, setEditPayment] = reactExports.useState(null);
  const [page, setPage] = reactExports.useState(1);
  const [form, setForm] = reactExports.useState({
    propertyId: "",
    tenantId: "",
    amount: "",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    status: PaymentStatus.Pending
  });
  const getTenantName = (id) => {
    var _a;
    return ((_a = tenants.find((ten) => ten.id === id)) == null ? void 0 : _a.name) ?? "—";
  };
  const getPropertyName = (id) => {
    var _a;
    return ((_a = properties.find((p) => p.id === id)) == null ? void 0 : _a.name) ?? "—";
  };
  const filtered = reactExports.useMemo(() => {
    const tenantMap = new Map(
      tenants.map((ten) => [ten.id.toString(), ten.name])
    );
    const propMap = new Map(properties.map((p) => [p.id.toString(), p.name]));
    const getTenant = (id) => tenantMap.get(id.toString()) ?? "—";
    const getProp = (id) => propMap.get(id.toString()) ?? "—";
    const fromMs = dateFrom ? new Date(dateFrom).getTime() : null;
    const toMs = dateTo ? (/* @__PURE__ */ new Date(`${dateTo}T23:59:59`)).getTime() : null;
    const base = payments.filter((p) => {
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      const dateMs = Number(p.date) / 1e6;
      if (fromMs !== null && dateMs < fromMs) return false;
      if (toMs !== null && dateMs > toMs) return false;
      return true;
    });
    return [...base].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "date") cmp = Number(a.date) - Number(b.date);
      else if (sortKey === "amount") cmp = Number(a.amount) - Number(b.amount);
      else if (sortKey === "tenant")
        cmp = getTenant(a.tenantId).localeCompare(getTenant(b.tenantId));
      else if (sortKey === "property")
        cmp = getProp(a.propertyId).localeCompare(getProp(b.propertyId));
      else if (sortKey === "status") cmp = a.status.localeCompare(b.status);
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [
    payments,
    statusFilter,
    dateFrom,
    dateTo,
    sortKey,
    sortDir,
    tenants,
    properties
  ]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  function handleSort(key) {
    if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }
  function handleStatusFilter(val) {
    setStatusFilter(val);
    setPage(1);
  }
  function handleDateFrom(val) {
    setDateFrom(val);
    setPage(1);
  }
  function handleDateTo(val) {
    setDateTo(val);
    setPage(1);
  }
  function handleExportCSV() {
    const headers = [
      t.revenue.columns.date,
      t.revenue.columns.tenant,
      t.revenue.columns.property,
      t.revenue.columns.amount,
      t.revenue.columns.status
    ];
    const rows = filtered.map((p) => {
      const dateMs = Number(p.date) / 1e6;
      const dateStr = new Date(dateMs).toISOString().split("T")[0];
      const amountNum = (Number(p.amount) / 100).toFixed(2);
      return [
        dateStr,
        getTenantName(p.tenantId),
        getPropertyName(p.propertyId),
        amountNum,
        p.status
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    link.download = `revenue-export-${today}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }
  async function handleAddPayment(e) {
    e.preventDefault();
    if (!form.propertyId || !form.tenantId || !form.amount) return;
    try {
      await addPayment.mutateAsync({
        propertyId: BigInt(form.propertyId),
        tenantId: BigInt(form.tenantId),
        amount: BigInt(Math.round(Number.parseFloat(form.amount) * 100)),
        date: BigInt(new Date(form.date).getTime()),
        status: form.status
      });
      ue.success(t.revenue.toastAdded);
      setAddOpen(false);
      setForm({
        propertyId: "",
        tenantId: "",
        amount: "",
        date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        status: PaymentStatus.Pending
      });
    } catch {
      ue.error(t.revenue.toastAddFailed);
    }
  }
  async function handleUpdateStatus(payment, status) {
    try {
      await updateStatus.mutateAsync({ id: payment.id, status });
      ue.success(t.revenue.toastUpdated(status));
      setEditPayment(null);
    } catch {
      ue.error(t.revenue.toastUpdateFailed);
    }
  }
  const statusLabels = {
    [PaymentStatus.Received]: t.revenue.filters.received,
    [PaymentStatus.Pending]: t.revenue.filters.pending,
    [PaymentStatus.Overdue]: t.revenue.filters.overdue
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "revenue-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: t.revenue.title,
        subtitle: t.revenue.subtitle,
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: handleExportCSV,
              className: "gap-2 font-display text-sm border-border text-muted-foreground hover:text-foreground hover:border-accent/50",
              "data-ocid": "export-csv-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                t.revenue.exportCSV
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setAddOpen(true),
              className: "gap-2 font-display text-sm",
              "data-ocid": "add-payment-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                t.revenue.addPayment
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "filter-bar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center gap-2 flex-wrap",
          "data-ocid": "status-filter-bar",
          children: STATUS_FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => handleStatusFilter(f.value),
              className: `px-3 py-1.5 rounded-md text-xs font-display font-semibold transition-colors-fast
                ${statusFilter === f.value ? "bg-accent/20 text-gold border border-accent/30" : "bg-muted/40 text-muted-foreground border border-transparent hover:bg-muted/70 hover:text-foreground"}`,
              "data-ocid": `filter-${f.value.toLowerCase()}`,
              children: f.label
            },
            f.value
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 flex-wrap",
          "data-ocid": "date-range-filter",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "date-from",
                  className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap",
                  children: t.revenue.dateRange.from
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "date-from",
                  type: "date",
                  value: dateFrom,
                  onChange: (e) => handleDateFrom(e.target.value),
                  className: "bg-input border-border font-display text-xs h-8 w-36 focus:border-accent/60 focus:ring-1 focus:ring-accent/40",
                  "data-ocid": "date-from-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "date-to",
                  className: "text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap",
                  children: t.revenue.dateRange.to
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "date-to",
                  type: "date",
                  value: dateTo,
                  onChange: (e) => handleDateTo(e.target.value),
                  className: "bg-input border-border font-display text-xs h-8 w-36 focus:border-accent/60 focus:ring-1 focus:ring-accent/40",
                  "data-ocid": "date-to-input"
                }
              )
            ] }),
            (dateFrom || dateTo) && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setDateFrom("");
                  setDateTo("");
                  setPage(1);
                },
                className: "text-xs text-muted-foreground hover:text-gold font-display transition-colors-fast",
                "data-ocid": "clear-date-filter",
                children: t.revenue.dateRange.clear
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-muted-foreground font-display", children: t.revenue.payments(filtered.length) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated rounded-lg overflow-hidden",
        "data-ocid": "payments-table",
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
                      onClick: () => handleSort("tenant"),
                      className: "flex items-center gap-1 cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.revenue.columns.tenant,
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { active: sortKey === "tenant", dir: sortDir })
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
                      onClick: () => handleSort("property"),
                      className: "flex items-center gap-1 cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.revenue.columns.property,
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
                  className: "text-right px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleSort("amount"),
                      className: "flex items-center justify-end gap-1 w-full cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.revenue.columns.amount,
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { active: sortKey === "amount", dir: sortDir })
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
                      onClick: () => handleSort("date"),
                      className: "flex items-center gap-1 cursor-pointer select-none whitespace-nowrap",
                      children: [
                        t.revenue.columns.date,
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SortIcon, { active: sortKey === "date", dir: sortDir })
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
                        t.revenue.columns.status,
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
                  children: t.revenue.columns.actions
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", colSpan: 6, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full rounded bg-muted/60" }) }) }, i)) : paginated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 6,
                className: "px-5 py-12 text-center text-muted-foreground text-sm font-display",
                "data-ocid": "payments-empty-state",
                children: t.revenue.noPayments
              }
            ) }) : paginated.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: `border-b border-border/50 hover:bg-muted/30 transition-colors-fast cursor-pointer ${i % 2 === 0 ? "" : "bg-muted/10"}`,
                onClick: () => setEditPayment(p),
                onKeyDown: (e) => {
                  if (e.key === "Enter") setEditPayment(p);
                },
                tabIndex: 0,
                "data-ocid": "payment-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 font-display text-foreground", children: getTenantName(p.tenantId) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground", children: getPropertyName(p.propertyId) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right font-mono text-gold tabular-nums", children: formatCurrencyCents(p.amount) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground", children: formatDate(p.date) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: p.status }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-display hover:text-foreground", children: t.common.update }) })
                ]
              },
              p.id.toString()
            )) })
          ] }) }),
          !isLoading && filtered.length > PAGE_SIZE && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-4 py-3 border-t border-border bg-muted/10",
              "data-ocid": "pagination-bar",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display text-muted-foreground", children: t.revenue.pagination.pageOf(safePage, totalPages) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPage((p) => Math.max(1, p - 1)),
                      disabled: safePage <= 1,
                      className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-gold hover:border-accent/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors-fast",
                      "aria-label": t.revenue.pagination.previous,
                      "data-ocid": "pagination-prev",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
                    }
                  ),
                  Array.from({ length: totalPages }, (_, i) => i + 1).filter(
                    (n) => n === 1 || n === totalPages || Math.abs(n - safePage) <= 1
                  ).reduce((acc, n, idx, arr) => {
                    if (idx > 0 && n - arr[idx - 1] > 1)
                      acc.push(`ellipsis-${n}`);
                    acc.push(n);
                    return acc;
                  }, []).map(
                    (item) => typeof item === "string" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "px-1 text-xs text-muted-foreground font-display",
                        children: "…"
                      },
                      item
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setPage(item),
                        className: `min-w-[28px] h-7 px-1.5 rounded-md text-xs font-display font-semibold transition-colors-fast border
                        ${item === safePage ? "bg-accent/20 text-gold border-accent/40" : "border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground"}`,
                        "data-ocid": `pagination-page-${item}`,
                        children: item
                      },
                      item
                    )
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
                      disabled: safePage >= totalPages,
                      className: "p-1.5 rounded-md border border-border text-muted-foreground hover:text-gold hover:border-accent/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors-fast",
                      "aria-label": t.revenue.pagination.next,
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
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: addOpen, onOpenChange: setAddOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "bg-popover border-border max-w-md",
        "data-ocid": "add-payment-dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: t.revenue.addPayment }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAddPayment, className: "space-y-4 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.revenue.form.property }),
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
                        "data-ocid": "payment-property-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t.revenue.form.selectProperty })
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
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.revenue.form.tenant }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.tenantId,
                  onValueChange: (v) => setForm((f) => ({ ...f, tenantId: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "bg-input border-border font-display",
                        "data-ocid": "payment-tenant-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t.revenue.form.selectTenant })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-popover border-border", children: tenants.filter((ten) => ten.active).map((ten) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectItem,
                      {
                        value: ten.id.toString(),
                        className: "font-display",
                        children: ten.name
                      },
                      ten.id.toString()
                    )) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.revenue.form.amount }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "0",
                    step: "0.01",
                    placeholder: "1250.00",
                    value: form.amount,
                    onChange: (e) => setForm((f) => ({ ...f, amount: e.target.value })),
                    className: "bg-input border-border font-mono",
                    "data-ocid": "payment-amount-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.revenue.form.date }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "date",
                    value: form.date,
                    onChange: (e) => setForm((f) => ({ ...f, date: e.target.value })),
                    className: "bg-input border-border font-display",
                    "data-ocid": "payment-date-input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-xs text-muted-foreground uppercase tracking-wider", children: t.revenue.form.status }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.status,
                  onValueChange: (v) => setForm((f) => ({ ...f, status: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "bg-input border-border font-display",
                        "data-ocid": "payment-status-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { className: "bg-popover border-border", children: Object.values(PaymentStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, className: "font-display", children: statusLabels[s] }, s)) })
                  ]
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
                  disabled: addPayment.isPending || !form.propertyId || !form.tenantId || !form.amount,
                  className: "font-display",
                  "data-ocid": "add-payment-submit",
                  children: addPayment.isPending ? t.revenue.form.adding : t.revenue.addPayment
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
        open: !!editPayment,
        onOpenChange: (open) => {
          if (!open) setEditPayment(null);
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "bg-popover border-border max-w-sm",
            "data-ocid": "edit-status-dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: t.revenue.updateStatus }) }),
              editPayment && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-md p-3 space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-display text-muted-foreground", children: [
                    getTenantName(editPayment.tenantId),
                    " ·",
                    " ",
                    getPropertyName(editPayment.propertyId)
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-bold text-gold tabular-nums", children: formatCurrencyCents(editPayment.amount) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(editPayment.date) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2", children: [
                  PaymentStatus.Received,
                  PaymentStatus.Pending,
                  PaymentStatus.Overdue
                ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleUpdateStatus(editPayment, s),
                    disabled: updateStatus.isPending,
                    className: `py-2 rounded-md text-xs font-display font-semibold transition-colors-fast border
                      ${editPayment.status === s ? "border-accent/40 bg-accent/15 text-gold" : "border-border bg-muted/30 text-muted-foreground hover:bg-muted/60 hover:text-foreground"}`,
                    "data-ocid": `status-option-${s.toLowerCase()}`,
                    children: statusLabels[s]
                  },
                  s
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    onClick: () => setEditPayment(null),
                    className: "font-display",
                    children: t.common.close
                  }
                ) })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  RevenuePage
};
