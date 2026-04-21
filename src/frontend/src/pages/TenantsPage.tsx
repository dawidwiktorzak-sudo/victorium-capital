import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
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
  Mail,
  Pencil,
  Phone,
  Plus,
  Search,
  UserX,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import {
  useAddTenant,
  useDeactivateTenant,
  usePaymentsByTenant,
  useProperties,
  useTenants,
  useUpdateTenant,
} from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import type { SortDirection, Tenant } from "../types";

type SortKey = "name" | "property" | "moveIn" | "status";
type StatusFilter = "all" | "active" | "inactive";

const PAGE_SIZE = 8;

function SortIcon({ active, dir }: { active: boolean; dir: SortDirection }) {
  if (!active)
    return <ChevronsUpDown className="w-3 h-3 text-muted-foreground" />;
  return dir === "asc" ? (
    <ChevronUp className="w-3 h-3 text-gold" />
  ) : (
    <ChevronDown className="w-3 h-3 text-gold" />
  );
}

interface TenantFormState {
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  moveInDate: string;
}

const emptyForm: TenantFormState = {
  name: "",
  email: "",
  phone: "",
  propertyId: "",
  moveInDate: new Date().toISOString().split("T")[0],
};

function TenantPaymentHistory({ tenantId }: { tenantId: bigint }) {
  const { t, formatCurrencyCents, formatDate } = useLocale();
  const { data: payments = [], isLoading } = usePaymentsByTenant(tenantId);

  if (isLoading) return <Skeleton className="h-20 rounded bg-muted/60" />;
  if (payments.length === 0) {
    return (
      <p className="text-xs text-muted-foreground text-center py-4">
        {t.tenants.noPaymentHistory}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th
              scope="col"
              className="text-left py-2 text-muted-foreground font-display uppercase tracking-wider"
            >
              {t.common.date}
            </th>
            <th
              scope="col"
              className="text-right py-2 text-muted-foreground font-display uppercase tracking-wider"
            >
              {t.common.amount}
            </th>
            <th
              scope="col"
              className="text-left py-2 pl-4 text-muted-foreground font-display uppercase tracking-wider"
            >
              {t.common.status}
            </th>
          </tr>
        </thead>
        <tbody>
          {[...payments]
            .sort((a, b) => Number(b.date) - Number(a.date))
            .slice(0, 8)
            .map((p) => (
              <tr key={p.id.toString()} className="border-b border-border/40">
                <td className="py-2 text-muted-foreground">
                  {formatDate(p.date)}
                </td>
                <td className="py-2 text-right font-mono text-gold tabular-nums">
                  {formatCurrencyCents(p.amount)}
                </td>
                <td className="py-2 pl-4">
                  <StatusBadge status={p.status} />
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export function TenantsPage() {
  const { t, formatDate } = useLocale();
  const { data: tenants = [], isLoading } = useTenants();
  const { data: properties = [] } = useProperties();
  const addTenant = useAddTenant();
  const updateTenant = useUpdateTenant();
  const deactivateTenant = useDeactivateTenant();

  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDirection>("asc");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [addOpen, setAddOpen] = useState(false);
  const [editTenant, setEditTenant] = useState<Tenant | null>(null);
  const [detailTenant, setDetailTenant] = useState<Tenant | null>(null);
  const [deactivateTarget, setDeactivateTarget] = useState<Tenant | null>(null);
  const [form, setForm] = useState<TenantFormState>(emptyForm);
  const [editForm, setEditForm] = useState<TenantFormState>(emptyForm);

  const propMap = useMemo(
    () => new Map(properties.map((p) => [p.id.toString(), p.name])),
    [properties],
  );
  const getPropertyName = (id: bigint) => propMap.get(id.toString()) ?? "—";

  // Sort + filter pipeline
  const sortedAndFiltered = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    const getProp = (id: bigint) => propMap.get(id.toString()) ?? "—";

    const filtered = tenants.filter((ten) => {
      // Status filter
      if (statusFilter === "active" && !ten.active) return false;
      if (statusFilter === "inactive" && ten.active) return false;
      // Text search: name OR property name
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
    Math.ceil(sortedAndFiltered.length / PAGE_SIZE),
  );
  const pagedTenants = sortedAndFiltered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  function resetPage() {
    setCurrentPage(1);
  }

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function handleSearch(value: string) {
    setSearchQuery(value);
    resetPage();
  }

  function handleStatusFilter(value: StatusFilter) {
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
      t.tenants.csv.status,
    ];

    const rows = sortedAndFiltered.map((ten) => {
      const rawMs = Number(ten.moveInDate);
      const dateMs = rawMs > 1e12 ? rawMs / 1_000_000 : rawMs;
      const d = new Date(dateMs);
      const dateStr = Number.isNaN(d.getTime())
        ? ""
        : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

      return [
        `"${ten.name.replace(/"/g, '""')}"`,
        `"${ten.email.replace(/"/g, '""')}"`,
        `"${ten.phone.replace(/"/g, '""')}"`,
        `"${getPropertyName(ten.propertyId).replace(/"/g, '""')}"`,
        dateStr,
        ten.active ? t.status.active : t.status.inactive,
      ].join(",");
    });

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tenants-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success(t.tenants.toastCsvExported);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.propertyId) return;
    try {
      await addTenant.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        propertyId: BigInt(form.propertyId),
        moveInDate: BigInt(new Date(form.moveInDate).getTime()),
      });
      toast.success(t.tenants.toastAdded(form.name));
      setAddOpen(false);
      setForm(emptyForm);
    } catch {
      toast.error(t.tenants.toastAddFailed);
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!editTenant || !editForm.name || !editForm.propertyId) return;
    try {
      await updateTenant.mutateAsync({
        id: editTenant.id,
        name: editForm.name,
        email: editForm.email,
        phone: editForm.phone,
        propertyId: BigInt(editForm.propertyId),
        moveInDate: BigInt(new Date(editForm.moveInDate).getTime()),
      });
      toast.success(t.tenants.toastUpdated);
      setEditTenant(null);
      if (detailTenant?.id === editTenant.id) setDetailTenant(null);
    } catch {
      toast.error(t.tenants.toastUpdateFailed);
    }
  }

  async function handleDeactivate() {
    if (!deactivateTarget) return;
    try {
      await deactivateTenant.mutateAsync(deactivateTarget.id);
      toast.success(t.tenants.toastDeactivated(deactivateTarget.name));
      setDeactivateTarget(null);
      if (detailTenant?.id === deactivateTarget.id) setDetailTenant(null);
    } catch {
      toast.error(t.tenants.toastDeactivateFailed);
    }
  }

  function openEdit(ten: Tenant) {
    setEditForm({
      name: ten.name,
      email: ten.email,
      phone: ten.phone,
      propertyId: ten.propertyId.toString(),
      moveInDate: new Date(Number(ten.moveInDate) / 1_000_000)
        .toISOString()
        .split("T")[0],
    });
    setEditTenant(ten);
  }

  const activeTenants = tenants.filter((ten) => ten.active).length;

  const statusFilterBtns: { key: StatusFilter; label: string }[] = [
    { key: "all", label: t.tenants.filters.all },
    { key: "active", label: t.tenants.filters.active },
    { key: "inactive", label: t.tenants.filters.inactive },
  ];

  return (
    <div className="space-y-6" data-ocid="tenants-page">
      <PageHeader
        title={t.tenants.title}
        subtitle={t.tenants.subtitle(activeTenants, properties.length)}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              onClick={handleExportCSV}
              className="gap-2 font-display text-sm text-muted-foreground hover:text-foreground"
              disabled={sortedAndFiltered.length === 0}
              data-ocid="export-csv-btn"
            >
              <Download className="w-4 h-4" />
              {t.tenants.exportCsv}
            </Button>
            <Button
              onClick={() => setAddOpen(true)}
              className="gap-2 font-display text-sm"
              data-ocid="add-tenant-btn"
            >
              <Plus className="w-4 h-4" />
              {t.tenants.addTenant}
            </Button>
          </div>
        }
      />

      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {/* Search input */}
        <div className="relative flex-1 min-w-0 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={t.tenants.searchPlaceholder}
            className="pl-9 bg-input border-border font-display focus-visible:ring-gold focus-visible:ring-1 focus-visible:border-gold"
            data-ocid="tenant-search-input"
          />
        </div>

        {/* Status filter buttons */}
        <fieldset
          className="flex items-center rounded-md border border-border overflow-hidden shrink-0"
          aria-label={t.tenants.filterByStatus}
          data-ocid="tenant-status-filter"
        >
          {statusFilterBtns.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => handleStatusFilter(key)}
              className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-wider transition-colors border-r border-border last:border-r-0 ${
                statusFilter === key
                  ? "bg-gold text-[#0a0a0a]"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
              }`}
              data-ocid={`status-filter-${key}`}
            >
              {label}
            </button>
          ))}
        </fieldset>
      </div>

      {/* Tenants Table */}
      <div
        className="card-elevated rounded-lg overflow-hidden"
        data-ocid="tenants-table"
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
                    onClick={() => handleSort("name")}
                    className="flex items-center gap-1 cursor-pointer select-none whitespace-nowrap"
                  >
                    {t.tenants.columns.name}{" "}
                    <SortIcon active={sortKey === "name"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {t.tenants.columns.contact}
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
                    {t.tenants.columns.property}{" "}
                    <SortIcon active={sortKey === "property"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  <button
                    type="button"
                    onClick={() => handleSort("moveIn")}
                    className="flex items-center gap-1 cursor-pointer select-none whitespace-nowrap"
                  >
                    {t.tenants.columns.moveIn}{" "}
                    <SortIcon active={sortKey === "moveIn"} dir={sortDir} />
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
                    {t.tenants.columns.status}{" "}
                    <SortIcon active={sortKey === "status"} dir={sortDir} />
                  </button>
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 w-24 text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {t.tenants.columns.actions}
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                [1, 2, 3, 4].map((i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="px-4 py-3.5" colSpan={6}>
                      <Skeleton className="h-5 w-full rounded bg-muted/60" />
                    </td>
                  </tr>
                ))
              ) : pagedTenants.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-muted-foreground text-sm font-display"
                    data-ocid="tenants-empty-state"
                  >
                    {searchQuery || statusFilter !== "all"
                      ? t.tenants.noResults
                      : t.tenants.noTenants}
                  </td>
                </tr>
              ) : (
                pagedTenants.map((ten, i) => (
                  <tr
                    key={ten.id.toString()}
                    className={`border-b border-border/50 hover:bg-muted/30 transition-colors-fast cursor-pointer ${i % 2 === 0 ? "" : "bg-muted/10"}`}
                    onClick={() => setDetailTenant(ten)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setDetailTenant(ten);
                    }}
                    tabIndex={0}
                    data-ocid="tenant-row"
                  >
                    <td className="px-4 py-3.5 font-display font-semibold text-foreground">
                      {ten.name}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Mail className="w-3 h-3 shrink-0" />
                          <span className="truncate max-w-[180px]">
                            {ten.email}
                          </span>
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Phone className="w-3 h-3 shrink-0" />
                          {ten.phone}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {getPropertyName(ten.propertyId)}
                    </td>
                    <td className="px-4 py-3.5 text-muted-foreground">
                      {formatDate(ten.moveInDate)}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge
                        status={ten.active ? "Active" : "Inactive"}
                      />
                    </td>
                    <td className="px-4 py-3.5">
                      <div
                        className="flex items-center gap-1 justify-end"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        <Button
                          variant="ghost"
                          size="icon"
                          className="w-7 h-7 text-muted-foreground hover:text-foreground"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEdit(ten);
                          }}
                          aria-label={t.common.edit}
                          data-ocid="edit-tenant-btn"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        {ten.active && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-7 h-7 text-muted-foreground hover:text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeactivateTarget(ten);
                            }}
                            aria-label={t.common.deactivate}
                            data-ocid="deactivate-tenant-btn"
                          >
                            <UserX className="w-3.5 h-3.5" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        {!isLoading && sortedAndFiltered.length > 0 && (
          <div
            className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/10"
            data-ocid="pagination-bar"
          >
            <p className="text-xs text-muted-foreground font-display">
              {t.tenants.pagination.showing(
                Math.min(
                  (currentPage - 1) * PAGE_SIZE + 1,
                  sortedAndFiltered.length,
                ),
                Math.min(currentPage * PAGE_SIZE, sortedAndFiltered.length),
                sortedAndFiltered.length,
              )}
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7 text-muted-foreground hover:text-gold disabled:opacity-30"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label={t.tenants.pagination.previous}
                data-ocid="pagination-prev"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-xs font-display font-semibold text-gold px-2">
                {currentPage} / {totalPages}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7 text-muted-foreground hover:text-gold disabled:opacity-30"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                aria-label={t.tenants.pagination.next}
                data-ocid="pagination-next"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Tenant Detail Panel */}
      <Dialog
        open={!!detailTenant}
        onOpenChange={(open) => {
          if (!open) setDetailTenant(null);
        }}
      >
        <DialogContent
          className="bg-popover border-border max-w-lg"
          data-ocid="tenant-detail-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2">
              {detailTenant?.name}
              {detailTenant?.active && <StatusBadge status="Active" />}
            </DialogTitle>
          </DialogHeader>
          {detailTenant && (
            <div className="space-y-5 mt-1">
              <div className="grid grid-cols-2 gap-3">
                <div className="card-elevated rounded-md p-3">
                  <p className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-1">
                    {t.tenants.detail.email}
                  </p>
                  <p className="text-sm text-foreground break-all">
                    {detailTenant.email}
                  </p>
                </div>
                <div className="card-elevated rounded-md p-3">
                  <p className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-1">
                    {t.tenants.detail.phone}
                  </p>
                  <p className="text-sm text-foreground">
                    {detailTenant.phone}
                  </p>
                </div>
                <div className="card-elevated rounded-md p-3">
                  <p className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-1">
                    {t.tenants.detail.property}
                  </p>
                  <p className="text-sm text-foreground">
                    {getPropertyName(detailTenant.propertyId)}
                  </p>
                </div>
                <div className="card-elevated rounded-md p-3">
                  <p className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-1">
                    {t.tenants.detail.moveInDate}
                  </p>
                  <p className="text-sm text-foreground">
                    {formatDate(detailTenant.moveInDate)}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  {t.tenants.paymentHistory}
                </h3>
                <TenantPaymentHistory tenantId={detailTenant.id} />
              </div>

              <div className="flex gap-2 justify-end pt-1 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => openEdit(detailTenant)}
                  className="gap-1.5 font-display"
                  data-ocid="detail-edit-btn"
                >
                  <Pencil className="w-3.5 h-3.5" /> {t.common.edit}
                </Button>
                {detailTenant.active && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setDeactivateTarget(detailTenant);
                      setDetailTenant(null);
                    }}
                    className="gap-1.5 font-display text-destructive hover:text-destructive hover:bg-destructive/10"
                    data-ocid="detail-deactivate-btn"
                  >
                    <UserX className="w-3.5 h-3.5" /> {t.common.deactivate}
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Tenant Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          className="bg-popover border-border max-w-md"
          data-ocid="add-tenant-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              {t.tenants.addTenant}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.tenants.form.fullName}
              </Label>
              <Input
                placeholder={t.tenants.form.namePlaceholder}
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="tenant-name-input"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                  {t.common.email}
                </Label>
                <Input
                  type="email"
                  placeholder={t.tenants.form.emailPlaceholder}
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="bg-input border-border font-display"
                  data-ocid="tenant-email-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                  {t.common.phone}
                </Label>
                <Input
                  type="tel"
                  placeholder={t.tenants.form.phonePlaceholder}
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  className="bg-input border-border font-display"
                  data-ocid="tenant-phone-input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.tenants.form.property}
              </Label>
              <Select
                value={form.propertyId}
                onValueChange={(v) => setForm((f) => ({ ...f, propertyId: v }))}
              >
                <SelectTrigger
                  className="bg-input border-border font-display"
                  data-ocid="tenant-property-select"
                >
                  <SelectValue placeholder={t.tenants.form.assignProperty} />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {properties
                    .filter((p) => !p.tenantId)
                    .map((p) => (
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
                {t.tenants.form.moveInDate}
              </Label>
              <Input
                type="date"
                value={form.moveInDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, moveInDate: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="tenant-movein-input"
              />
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
                disabled={addTenant.isPending || !form.name || !form.propertyId}
                className="font-display"
                data-ocid="add-tenant-submit"
              >
                {addTenant.isPending ? t.tenants.adding : t.tenants.addTenant}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Tenant Dialog */}
      <Dialog
        open={!!editTenant}
        onOpenChange={(open) => {
          if (!open) setEditTenant(null);
        }}
      >
        <DialogContent
          className="bg-popover border-border max-w-md"
          data-ocid="edit-tenant-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              {t.tenants.editTenant}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleUpdate} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.tenants.form.fullName}
              </Label>
              <Input
                value={editForm.name}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, name: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="edit-tenant-name-input"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                  {t.common.email}
                </Label>
                <Input
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="bg-input border-border font-display"
                  data-ocid="edit-tenant-email-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                  {t.common.phone}
                </Label>
                <Input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) =>
                    setEditForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  className="bg-input border-border font-display"
                  data-ocid="edit-tenant-phone-input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.common.property}
              </Label>
              <Select
                value={editForm.propertyId}
                onValueChange={(v) =>
                  setEditForm((f) => ({ ...f, propertyId: v }))
                }
              >
                <SelectTrigger
                  className="bg-input border-border font-display"
                  data-ocid="edit-tenant-property-select"
                >
                  <SelectValue />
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
                {t.tenants.form.moveInDate}
              </Label>
              <Input
                type="date"
                value={editForm.moveInDate}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, moveInDate: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="edit-tenant-movein-input"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setEditTenant(null)}
                className="font-display"
              >
                {t.common.cancel}
              </Button>
              <Button
                type="submit"
                disabled={
                  updateTenant.isPending ||
                  !editForm.name ||
                  !editForm.propertyId
                }
                className="font-display"
                data-ocid="update-tenant-submit"
              >
                {updateTenant.isPending ? t.tenants.saving : t.common.save}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Deactivate Confirmation */}
      <AlertDialog
        open={!!deactivateTarget}
        onOpenChange={(open) => {
          if (!open) setDeactivateTarget(null);
        }}
      >
        <AlertDialogContent
          className="bg-popover border-border"
          data-ocid="deactivate-confirm-dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-foreground">
              {t.tenants.deactivateTenant}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              {t.tenants.deactivateConfirm.description(
                deactivateTarget?.name ?? "",
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="font-display"
              data-ocid="deactivate-cancel-btn"
            >
              {t.common.cancel}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeactivate}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 font-display"
              data-ocid="deactivate-confirm-btn"
            >
              {deactivateTenant.isPending
                ? t.tenants.deactivating
                : t.common.deactivate}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
