import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Building2, DoorClosed, DoorOpen, Pencil, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PropertyStatus } from "../backend.d";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/StatusBadge";
import {
  useAddProperty,
  useProperties,
  useTenants,
  useUpdateProperty,
} from "../hooks/useBackend";
import { useLocale } from "../hooks/useLocale";
import type { Property } from "../types";

interface PropertyFormState {
  name: string;
  address: string;
  monthlyRent: string;
}

const emptyForm: PropertyFormState = { name: "", address: "", monthlyRent: "" };

function PropertyCard({
  property,
  tenantName,
  onEdit,
}: {
  property: Property;
  tenantName: string;
  onEdit: (p: Property) => void;
}) {
  const { t, formatCurrency } = useLocale();
  const isOccupied = property.status === PropertyStatus.Occupied;

  return (
    <div
      className="card-elevated rounded-lg p-5 flex flex-col gap-4 transition-smooth hover:border-accent/30"
      data-ocid="property-card"
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 ${
              isOccupied ? "bg-[oklch(0.62_0.18_145_/_0.12)]" : "bg-muted/60"
            }`}
          >
            {isOccupied ? (
              <DoorClosed className="w-4 h-4 text-[oklch(0.72_0.15_145)]" />
            ) : (
              <DoorOpen className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground truncate">
              {property.name}
            </h3>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {property.address}
            </p>
          </div>
        </div>
        <StatusBadge status={property.status} className="shrink-0" />
      </div>

      {/* Rent + Tenant */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-muted/30 rounded-md p-3">
          <p className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-1">
            {t.properties.card.monthlyRent}
          </p>
          <p className="text-lg font-display font-bold text-gold tabular-nums">
            {formatCurrency(property.monthlyRent)}
          </p>
        </div>
        <div className="bg-muted/30 rounded-md p-3">
          <p className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-1">
            {t.properties.card.tenant}
          </p>
          <p className="text-sm font-display text-foreground truncate">
            {isOccupied ? (
              tenantName
            ) : (
              <span className="text-muted-foreground italic text-xs">
                {t.status.vacant}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end pt-1 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(property)}
          className="gap-1.5 text-xs font-display text-muted-foreground hover:text-foreground"
          aria-label={`${t.properties.editBtn} ${property.name}`}
          data-ocid="edit-property-btn"
        >
          <Pencil className="w-3.5 h-3.5" />
          {t.properties.editBtn}
        </Button>
      </div>
    </div>
  );
}

export function PropertiesPage() {
  const { t, formatCurrency } = useLocale();
  const { data: properties = [], isLoading } = useProperties();
  const { data: tenants = [] } = useTenants();
  const addProperty = useAddProperty();
  const updateProperty = useUpdateProperty();

  const [addOpen, setAddOpen] = useState(false);
  const [editProperty, setEditProperty] = useState<Property | null>(null);
  const [form, setForm] = useState<PropertyFormState>(emptyForm);
  const [editForm, setEditForm] = useState<PropertyFormState>(emptyForm);

  const occupied = properties.filter(
    (p) => p.status === PropertyStatus.Occupied,
  ).length;
  const vacant = properties.length - occupied;
  const totalRent = properties.reduce((acc, p) => acc + p.monthlyRent, 0n);

  const getTenantName = (p: Property) => {
    if (!p.tenantId) return "";
    return tenants.find((t) => t.id === p.tenantId)?.name ?? "Unknown";
  };

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.address || !form.monthlyRent) return;
    try {
      await addProperty.mutateAsync({
        name: form.name,
        address: form.address,
        monthlyRent: BigInt(Math.round(Number.parseFloat(form.monthlyRent))),
      });
      toast.success(t.properties.toastAdded(form.name));
      setAddOpen(false);
      setForm(emptyForm);
    } catch {
      toast.error(t.properties.toastAddFailed);
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (
      !editProperty ||
      !editForm.name ||
      !editForm.address ||
      !editForm.monthlyRent
    )
      return;
    try {
      await updateProperty.mutateAsync({
        id: editProperty.id,
        name: editForm.name,
        address: editForm.address,
        monthlyRent: BigInt(
          Math.round(Number.parseFloat(editForm.monthlyRent)),
        ),
        status: editProperty.status,
        tenantId: editProperty.tenantId,
      });
      toast.success(t.properties.toastUpdated);
      setEditProperty(null);
    } catch {
      toast.error(t.properties.toastUpdateFailed);
    }
  }

  function openEdit(p: Property) {
    setEditForm({
      name: p.name,
      address: p.address,
      monthlyRent: Number(p.monthlyRent).toString(),
    });
    setEditProperty(p);
  }

  return (
    <div className="space-y-6" data-ocid="properties-page">
      <PageHeader
        title={t.properties.title}
        subtitle={t.properties.subtitle}
        actions={
          <Button
            onClick={() => setAddOpen(true)}
            className="gap-2 font-display text-sm"
            data-ocid="add-property-btn"
          >
            <Plus className="w-4 h-4" />
            {t.properties.addProperty}
          </Button>
        }
      />

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4" data-ocid="property-stats">
        <div className="card-elevated rounded-lg p-4 flex flex-col gap-1">
          <span className="text-xs font-display text-muted-foreground uppercase tracking-widest">
            {t.properties.stats.total}
          </span>
          <div className="flex items-end gap-2">
            <span className="kpi-number text-2xl text-foreground">
              {properties.length}
            </span>
            <Building2 className="w-4 h-4 text-muted-foreground mb-1" />
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            {t.properties.stats.potential(formatCurrency(totalRent))}
          </span>
        </div>
        <div className="card-elevated rounded-lg p-4 flex flex-col gap-1">
          <span className="text-xs font-display text-muted-foreground uppercase tracking-widest">
            {t.properties.stats.occupied}
          </span>
          <div className="flex items-end gap-2">
            <span className="kpi-number text-2xl text-[oklch(0.72_0.15_145)]">
              {occupied}
            </span>
            <DoorClosed className="w-4 h-4 text-[oklch(0.62_0.18_145)] mb-1" />
          </div>
          <span className="text-xs text-muted-foreground">
            {properties.length > 0
              ? t.properties.stats.occupancyRate(
                  ((occupied / properties.length) * 100).toFixed(0),
                )
              : t.properties.stats.noPropertiesYet}
          </span>
        </div>
        <div className="card-elevated rounded-lg p-4 flex flex-col gap-1">
          <span className="text-xs font-display text-muted-foreground uppercase tracking-widest">
            {t.properties.stats.vacant}
          </span>
          <div className="flex items-end gap-2">
            <span
              className={`kpi-number text-2xl ${vacant > 0 ? "text-gold" : "text-foreground"}`}
            >
              {vacant}
            </span>
            <DoorOpen className="w-4 h-4 text-muted-foreground mb-1" />
          </div>
          <span className="text-xs text-muted-foreground">
            {vacant > 0
              ? t.properties.stats.availableForTenants
              : t.properties.stats.fullyOccupied}
          </span>
        </div>
      </div>

      {/* Properties Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-48 rounded-lg bg-muted/60" />
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div
          className="card-elevated rounded-lg flex flex-col items-center justify-center py-16 gap-3"
          data-ocid="properties-empty-state"
        >
          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-gold" />
          </div>
          <p className="text-base font-display font-semibold text-foreground">
            {t.properties.noProperties}
          </p>
          <p className="text-sm text-muted-foreground text-center max-w-xs">
            {t.properties.noPropertiesDesc}
          </p>
          <Button
            onClick={() => setAddOpen(true)}
            className="gap-2 font-display mt-2"
            data-ocid="empty-add-property-btn"
          >
            <Plus className="w-4 h-4" />
            {t.properties.addFirstProperty}
          </Button>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          data-ocid="properties-grid"
        >
          {properties.map((p) => (
            <PropertyCard
              key={p.id.toString()}
              property={p}
              tenantName={getTenantName(p)}
              onEdit={openEdit}
            />
          ))}
        </div>
      )}

      {/* Add Property Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          className="bg-popover border-border max-w-md"
          data-ocid="add-property-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              {t.properties.addProperty}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAdd} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.properties.form.propertyName}
              </Label>
              <Input
                placeholder={t.properties.form.propertyNamePlaceholder}
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="property-name-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.properties.form.address}
              </Label>
              <Input
                placeholder={t.properties.form.addressPlaceholder}
                value={form.address}
                onChange={(e) =>
                  setForm((f) => ({ ...f, address: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="property-address-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.properties.form.monthlyRent}
              </Label>
              <Input
                type="number"
                min="0"
                step="1"
                placeholder={t.properties.form.rentPlaceholder}
                value={form.monthlyRent}
                onChange={(e) =>
                  setForm((f) => ({ ...f, monthlyRent: e.target.value }))
                }
                className="bg-input border-border font-mono"
                data-ocid="property-rent-input"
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
                disabled={
                  addProperty.isPending ||
                  !form.name ||
                  !form.address ||
                  !form.monthlyRent
                }
                className="font-display"
                data-ocid="add-property-submit"
              >
                {addProperty.isPending
                  ? t.properties.adding
                  : t.properties.addProperty}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Property Dialog */}
      <Dialog
        open={!!editProperty}
        onOpenChange={(open) => {
          if (!open) setEditProperty(null);
        }}
      >
        <DialogContent
          className="bg-popover border-border max-w-md"
          data-ocid="edit-property-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground">
              {t.properties.editProperty}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleUpdate} className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.properties.form.propertyName}
              </Label>
              <Input
                value={editForm.name}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, name: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="edit-property-name-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.properties.form.address}
              </Label>
              <Input
                value={editForm.address}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, address: e.target.value }))
                }
                className="bg-input border-border font-display"
                data-ocid="edit-property-address-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="font-display text-xs text-muted-foreground uppercase tracking-wider">
                {t.properties.form.monthlyRent}
              </Label>
              <Input
                type="number"
                min="0"
                step="1"
                value={editForm.monthlyRent}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, monthlyRent: e.target.value }))
                }
                className="bg-input border-border font-mono"
                data-ocid="edit-property-rent-input"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setEditProperty(null)}
                className="font-display"
              >
                {t.common.cancel}
              </Button>
              <Button
                type="submit"
                disabled={
                  updateProperty.isPending ||
                  !editForm.name ||
                  !editForm.address ||
                  !editForm.monthlyRent
                }
                className="font-display"
                data-ocid="update-property-submit"
              >
                {updateProperty.isPending ? t.properties.saving : t.common.save}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
