import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsUpDown,
  Download,
  Plus,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PaymentStatus } from "../backend.d";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import {
  useAddPayment,
  usePayments,
  useProperties,
  useTenants,
  useUpdatePaymentStatus,
} from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import type { Payment, SortDirection } from "../types";

type SortKey = "date" | "amount" | "tenant" | "property" | "status";

const PAGE_SIZE = 10;

function SortIcon({ active, dir }: { active: boolean; dir: SortDirection }) {
  if (!active)
    return <ChevronsUpDown className="w-3 h-3 text-muted-foreground" />;
  return dir === "asc" ? (
    <ChevronUp className="w-3 h-3 text-gold" />
  ) : (
    <ChevronDown className="w-3 h-3 text-gold" />
  );
}

interface AddForm {
  propertyId: string;
  tenantId: string;
  amount: string;
  date: string;
  status: PaymentStatus;
}

export function RevenuePage() {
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
    { value: PaymentStatus.Overdue, label: t.revenue.filters.overdue },
  ];

  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<SortDirection>("desc");
  const [addOpen, setAddOpen] = useState(false);
  const [editPayment, setEditPayment] = useState<Payment | null>(null);
  const [page, setPage] = useState(1);

  const [form, setForm] = useState<AddForm>({
    propertyId: "",
    tenantId: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    status: PaymentStatus.Pending,
  });

  const getTenantName = (id: bigint) =>
    tenants.find((ten) => ten.id === id)?.name ?? "—";
  const getPropertyName = (id: bigint) =>
    properties.find((p) => p.id === id)?.name ?? "—";

  const filtered = useMemo(() => {
    const tenantMap = new Map(
      tenants.map((ten) => [ten.id.toString(), ten.name]),
    );
    const propMap = new Map(properties.map((p) => [p.id.toString(), p.name]));
    const getTenant = (id: bigint) => tenantMap.get(id.toString()) ?? "—";
    const getProp = (id: bigint) => propMap.get(id.toString()) ?? "—";

    const fromMs = dateFrom ? new Date(dateFrom).getTime() : null;
    const toMs = dateTo ? new Date(`${dateTo}T23:59:59`).getTime() : null;

    const base = payments.filter((p) => {
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      const dateMs = Number(p.date) / 1_000_000;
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
    properties,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  function handleStatusFilter(val: string) {
    setStatusFilter(val);
    setPage(1);
  }

  function handleDateFrom(val: string) {
    setDateFrom(val);
    setPage(1);
  }

  function handleDateTo(val: string) {
    setDateTo(val);
    setPage(1);
  }

  function handleExportCSV() {
    const headers = [
      t.revenue.columns.date,
      t.revenue.columns.tenant,
      t.revenue.columns.property,
      t.revenue.columns.amount,
      t.revenue.columns.status,
    ];

    const rows = filtered.map((p) => {
      const dateMs = Number(p.date) / 1_000_000;
      const dateStr = new Date(dateMs).toISOString().split("T")[0];
      const amountNum = (Number(p.amount) / 100).toFixed(2);
      return [
        dateStr,
        getTenantName(p.tenantId),
        getPropertyName(p.propertyId),
        amountNum,
        p.status,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",");
    });

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const today = new Date().toISOString().split("T")[0];
    link.download = `revenue-export-${today}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleAddPayment(e: React.FormEvent) {
    e.preventDefault();
    if (!form.propertyId || !form.tenantId || !form.amount) return;
    try {
      await addPayment.mutateAsync({
        propertyId: BigInt(form.propertyId),
        tenantId: BigInt(form.tenantId),
        amount: BigInt(Math.round(Number.parseFloat(form.amount) * 100)),
        date: BigInt(new Date(form.date).getTime()),
        status: form.status,
      });
      toast.success(t.revenue.toastAdded);
      setAddOpen(false);
      setForm({
        propertyId: "",
        tenantId: "",
        amount: "",
        date: new Date().toISOString().split("T")[0],
        status: PaymentStatus.Pending,
      });
    } catch {
      toast.error(t.revenue.toastAddFailed);
    }
  }

  async function handleUpdateStatus(payment: Payment, status: PaymentStatus) {
    try {
      await updateStatus.mutateAsync({ id: payment.id, status });
      toast.success(t.revenue.toastUpdated(status));
      setEditPayment(null);
    } catch {
      toast.error(t.revenue.toastUpdateFailed);
    }
  }

  const statusLabels: Record<PaymentStatus, string> = {
    [PaymentStatus.Received]: t.revenue.filters.received,
    [PaymentStatus.Pending]: t.revenue.filters.pending,
    [PaymentStatus.Overdue]: t.revenue.filters.overdue,
  };

  return (
    <div className="space-y-6" data-ocid="revenue-page">
      <PageHeader
        title={t.revenue.title}
        subtitle={t.revenue.subtitle}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handleExportCSV}
              className="gap-2 font-display text-sm border-border text-muted-foreground hover:text-foreground hover:border-accent/50"
              data-ocid="export-csv-btn"
            >
              <Download className="w-4 h-4" />
              {t.revenue.exportCSV}
            </Button>
            <Button
              onClick={() => setAddOpen(true)}
              className="gap-2 font-display text-sm"
              data-ocid="add-payment-btn"
            >
              <Plus className="w-4 h-4" />
              {t.revenue.addPayment}
            </Button>
          </div>
        }
      />

      {/* Filter bar */}
      <div className="space-y-3" data-ocid="filter-bar">
        {/* Status filters */}
        <div
          className="flex items-center gap-2 flex-wrap"
          data-ocid="status-filter-bar"
        >
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => handleStatusFilter(f.value)}
              className={`px-3 py-1.5 rounded-md text-xs font-display font-semibold transition-colors-fast
                ${
                  statusFilter === f.value
                    ? "bg-accent/20 text-gold border border-accent/30"
                    : "bg-muted/40 text-muted-foreground border border-transparent hover:bg-muted/70 hover:text-foreground"
                }`}
              data-ocid={`filter-${f.value.toLowerCase()}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Date range filters */}
        <div
          className="flex items-center gap-3 flex-wrap"
          data-ocid="date-range-filter"
        >
          <div className="flex items-center gap-2">
            <label
              htmlFor="date-from"
              className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap"
            >
              {t.revenue.dateRange.from}
            </label>
            <Input
              id="date-from"
              type="date"
              value={dateFrom}
              onChange={(e) => handleDateFrom(e.target.value)}
              className="bg-input border-border font-display text-xs h-8 w-36 focus:border-accent/60 focus:ring-1 focus:ring-accent/40"
              data-ocid="date-from-input"
            />
          </div>
          <div className="flex items-center gap-2">
            <label
              htmlFor="date-to"
              className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap"
            >
              {t.revenue.dateRange.to}
            </label>
            <Input
              id="date-to"
              type="date"
              value={dateTo}
              onChange={(e) => handleDateTo(e.target.value)}
              className="bg-input border-border font-display text-xs h-8 w-36 focus:border-accent/60 focus:ring-1 focus:ring-accent/40"
              data-ocid="date-to-input"
            />
          </div>
          {(dateFrom || dateTo) && (
            <button
              type="button"
              onClick={() => {
                setDateFrom("");
                setDateTo("");
                setPage(1);
              }}
              className="text-xs text-muted-foreground hover:text-gold font-display transition-colors-fast"
              data-ocid="clear-date-filter"
            >
              {t.revenue.dateRange.clear}
            </button>
          )}
          <span className="ml-auto text-xs text-muted-foreground font-display">
            {t.revenue.payments(filtered.length)}
          </span>
        </div>
      </div>

      {/* Payments Table */}
      <div
        className="card-elevated rounded-lg overflow-hidden"
        data-ocid="payments-table"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th
                  scope="col"
                  className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("tenant")}
                    className="flex items-center gap-1 cursor-pointer select-none whitespace-nowrap"
                  >
                    {t.revenue.columns.tenant}{" "}
                    <SortIcon active={sortKey === "tenant"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("property")}
                    className="flex items-center gap-1 cursor-pointer select-none whitespace-nowrap"
                  >
                    {t.revenue.columns.property}{" "}
                    <SortIcon active={sortKey === "property"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="text-right px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("amount")}
                    className="flex items-center justify-end gap-1 w-full cursor-pointer select-none whitespace-nowrap"
                  >
                    {t.revenue.columns.amount}{" "}
                    <SortIcon active={sortKey === "amount"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("date")}
                    className="flex items-center gap-1 cursor-pointer select-none whitespace-nowrap"
                  >
                    {t.revenue.columns.date}{" "}
                    <SortIcon active={sortKey === "date"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("status")}
                    className="flex items-center gap-1 cursor-pointer select-none whitespace-nowrap"
                  >
                    {t.revenue.columns.status}{" "}
                    <SortIcon active={sortKey === "status"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 w-24 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {t.revenue.columns.actions}
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="px-4 py-3.5" colSpan={6}>
                      <Skeleton className="h-5 w-full rounded bg-muted/60" />
                    </td>
                  </tr>
                ))
              ) : paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-muted-foreground text-sm font-display"
                    data-ocid="payments-empty-state"
                  >
                    {t.revenue.noPayments}
                  </td>
                </tr>
              ) : (
                paginated.map((p, i) => (
                  <tr
                    key={p.id.toString()}
                    className={`border-b border-border/50 hover:bg-muted/30 transition-colors-fast cursor-pointer ${i % 2 === 0 ? "" : "bg-muted/10"}`}
                    onClick={() => setEditPayment(p)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setEditPayment(p);
                    }}
                    tabIndex={0}
                    data-ocid="payment-row"
                  >
                    <td className="px-4 py-3.5 font-display text-foreground">
                      {getTenantName(p.tenantId)}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {getPropertyName(p.propertyId)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-gold tabular-nums">
                      {formatCurrencyCents(p.amount)}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {formatDate(p.date)}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={p.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <span className="text-xs text-muted-foreground font-display hover:text-foreground">
                        {t.common.update}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isLoading && filtered.length > PAGE_SIZE && (
          <div
            className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/10"
            data-ocid="pagination-bar"
          >
            <span className="text-xs font-display text-muted-foreground">
              {t.revenue.pagination.pageOf(safePage, totalPages)}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safePage <= 1}
                className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-gold hover:border-accent/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors-fast"
                aria-label={t.revenue.pagination.previous}
                data-ocid="pagination-prev"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (n) =>
                    n === 1 || n === totalPages || Math.abs(n - safePage) <= 1,
                )
                .reduce<(number | string)[]>((acc, n, idx, arr) => {
                  if (idx > 0 && n - (arr[idx - 1] as number) > 1)
                    acc.push(`ellipsis-${n}`);
                  acc.push(n);
                  return acc;
                }, [])
                .map((item) =>
                  typeof item === "string" ? (
                    <span
                      key={item}
                      className="px-1 text-xs text-muted-foreground font-display"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPage(item as number)}
                      className={`min-w-[28px] h-7 px-1.5 rounded-md text-xs font-display font-semibold transition-colors-fast border
                        ${
                          item === safePage
                            ? "bg-accent/20 text-gold border-accent/40"
                            : "border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                        }`}
                      data-ocid={`pagination-page-${item}`}
                    >
                      {item}
                    </button>
                  ),
                )}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage >= totalPages}
                className="p-1.5 rounded-md border border-border text-muted-foreground hover:text-gold hover:border-accent/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors-fast"
                aria-label={t.revenue.pagination.next}
                data-ocid="pagination-next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Payment Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          className="bg-popover border-border max-w-md"
          data-ocid="add-payment-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              {t.revenue.addPayment}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddPayment} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.revenue.form.property}
              </Label>
              <Select
                value={form.propertyId}
                onValueChange={(v) => setForm((f) => ({ ...f, propertyId: v }))}
              >
                <SelectTrigger
                  className="bg-input border-border font-display"
                  data-ocid="payment-property-select"
                >
                  <SelectValue placeholder={t.revenue.form.selectProperty} />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {properties.map((p) => (
                    <SelectItem
                      key={p.id.toString()}
                      value={p.id.toString()}
                      className="font-display"
                    >
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.revenue.form.tenant}
              </Label>
              <Select
                value={form.tenantId}
                onValueChange={(v) => setForm((f) => ({ ...f, tenantId: v }))}
              >
                <SelectTrigger
                  className="bg-input border-border font-display"
                  data-ocid="payment-tenant-select"
                >
                  <SelectValue placeholder={t.revenue.form.selectTenant} />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {tenants
                    .filter((ten) => ten.active)
                    .map((ten) => (
                      <SelectItem
                        key={ten.id.toString()}
                        value={ten.id.toString()}
                        className="font-display"
                      >
                        {ten.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                  {t.revenue.form.amount}
                </Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="1250.00"
                  value={form.amount}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, amount: e.target.value }))
                  }
                  className="bg-input border-border font-mono"
                  data-ocid="payment-amount-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                  {t.revenue.form.date}
                </Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, date: e.target.value }))
                  }
                  className="bg-input border-border font-display"
                  data-ocid="payment-date-input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.revenue.form.status}
              </Label>
              <Select
                value={form.status}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, status: v as PaymentStatus }))
                }
              >
                <SelectTrigger
                  className="bg-input border-border font-display"
                  data-ocid="payment-status-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {Object.values(PaymentStatus).map((s) => (
                    <SelectItem key={s} value={s} className="font-display">
                      {statusLabels[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setAddOpen(false)}
                className="font-display"
              >
                {t.common.cancel}
              </Button>
              <Button
                type="submit"
                disabled={
                  addPayment.isPending ||
                  !form.propertyId ||
                  !form.tenantId ||
                  !form.amount
                }
                className="font-display"
                data-ocid="add-payment-submit"
              >
                {addPayment.isPending
                  ? t.revenue.form.adding
                  : t.revenue.addPayment}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Status Dialog */}
      <Dialog
        open={!!editPayment}
        onOpenChange={(open) => {
          if (!open) setEditPayment(null);
        }}
      >
        <DialogContent
          className="bg-popover border-border max-w-sm"
          data-ocid="edit-status-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              {t.revenue.updateStatus}
            </DialogTitle>
          </DialogHeader>
          {editPayment && (
            <div className="space-y-4 mt-2">
              <div className="card-elevated rounded-md p-3 space-y-1">
                <p className="text-xs font-display text-muted-foreground">
                  {getTenantName(editPayment.tenantId)} ·{" "}
                  {getPropertyName(editPayment.propertyId)}
                </p>
                <p className="text-lg font-display font-bold text-gold tabular-nums">
                  {formatCurrencyCents(editPayment.amount)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(editPayment.date)}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  PaymentStatus.Received,
                  PaymentStatus.Pending,
                  PaymentStatus.Overdue,
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleUpdateStatus(editPayment, s)}
                    disabled={updateStatus.isPending}
                    className={`py-2 rounded-md text-xs font-display font-semibold transition-colors-fast border
                      ${
                        editPayment.status === s
                          ? "border-accent/40 bg-accent/15 text-gold"
                          : "border-border bg-muted/30 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      }`}
                    data-ocid={`status-option-${s.toLowerCase()}`}
                  >
                    {statusLabels[s]}
                  </button>
                ))}
              </div>
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  onClick={() => setEditPayment(null)}
                  className="font-display"
                >
                  {t.common.close}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
