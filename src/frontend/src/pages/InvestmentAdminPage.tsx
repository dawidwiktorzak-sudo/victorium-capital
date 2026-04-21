import { SectionHeader } from "@/components/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
import { Textarea } from "@/components/ui/textarea";
import {
  useAddInvestment,
  useIsAdmin,
  useListInvestments,
  useRemoveInvestment,
  useUpdateInvestment,
} from "@/hooks/useBackend";
import type { AddInvestmentInput, Investment } from "@/types";
import { Navigate } from "@tanstack/react-router";
import { AlertTriangle, Edit2, PlusCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { RiskLevel } from "../backend.d";
import { useLocale } from "../hooks/useLocale";

// ── Types ──────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  description: string;
  expectedReturnPercent: string;
  timelineMonths: string;
  minimumInvestment: string;
  riskLevel: RiskLevel;
}

const EMPTY_FORM: FormState = {
  name: "",
  description: "",
  expectedReturnPercent: "",
  timelineMonths: "",
  minimumInvestment: "",
  riskLevel: RiskLevel.Medium,
};

// ── Risk badge ─────────────────────────────────────────────────────────────────

function RiskBadge({ level }: { level: RiskLevel }) {
  const variants: Record<RiskLevel, string> = {
    Low: "bg-success/15 text-success border-success/30",
    Medium: "bg-warning/15 text-warning border-warning/30",
    High: "bg-destructive/15 text-destructive border-destructive/30",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-body font-medium border ${variants[level]}`}
    >
      {level}
    </span>
  );
}

// ── Form validation ────────────────────────────────────────────────────────────

function validateForm(form: FormState): Record<string, string> {
  const errors: Record<string, string> = {};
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

// ── Gold input style ───────────────────────────────────────────────────────────

const goldInput =
  "bg-[oklch(0.09_0.002_60)] border-[oklch(0.675_0.115_62_/_0.2)] text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.675_0.115_62_/_0.65)] focus:ring-1 focus:ring-[oklch(0.675_0.115_62_/_0.25)] transition-colors duration-200";

// ── Project form modal ─────────────────────────────────────────────────────────

interface ProjectFormModalProps {
  open: boolean;
  onClose: () => void;
  editingProject: Investment | null;
}

function ProjectFormModal({
  open,
  onClose,
  editingProject,
}: ProjectFormModalProps) {
  const addMutation = useAddInvestment();
  const updateMutation = useUpdateInvestment();
  const { t } = useLocale();
  const pt = t.portal.admin;

  const [form, setForm] = useState<FormState>(() =>
    editingProject
      ? {
          name: editingProject.name,
          description: editingProject.description,
          expectedReturnPercent:
            editingProject.expectedReturnPercent.toString(),
          timelineMonths: editingProject.timelineMonths.toString(),
          minimumInvestment: editingProject.minimumInvestment.toString(),
          riskLevel: editingProject.riskLevel as RiskLevel,
        }
      : EMPTY_FORM,
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const isEditing = editingProject !== null;

  function set(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload: AddInvestmentInput = {
      name: form.name.trim(),
      description: form.description.trim(),
      expectedReturnPercent: Number.parseFloat(form.expectedReturnPercent),
      timelineMonths: BigInt(Number.parseInt(form.timelineMonths)),
      minimumInvestment: Number.parseFloat(form.minimumInvestment),
      riskLevel: form.riskLevel,
    };

    try {
      if (isEditing && editingProject) {
        await updateMutation.mutateAsync({
          id: editingProject.id,
          input: { id: editingProject.id, ...payload },
        });
        toast.success("Project updated successfully");
      } else {
        await addMutation.mutateAsync(payload);
        toast.success("Project added successfully");
      }
      onClose();
    } catch {
      toast.error(`Failed to ${isEditing ? "update" : "add"} project`);
    }
  }

  const isPending = addMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-lg border-0 p-0 overflow-hidden"
        style={{
          background: "oklch(0.10 0.002 60)",
          border: "1px solid oklch(0.675 0.115 62 / 0.25)",
          boxShadow:
            "0 24px 64px oklch(0 0 0 / 0.7), 0 0 0 1px oklch(0.675 0.115 62 / 0.08)",
        }}
        data-ocid="project-form-modal"
      >
        {/* Header stripe */}
        <div
          className="px-6 py-4"
          style={{ borderBottom: "1px solid oklch(0.675 0.115 62 / 0.14)" }}
        >
          <DialogHeader>
            <DialogTitle className="font-display font-bold text-foreground text-base uppercase tracking-widest">
              {isEditing ? pt.editProject : pt.addNewProject}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-body text-xs mt-0.5">
              {isEditing
                ? "Update the investment project details below."
                : "Fill in the details for the new investment project."}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          {/* Name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="proj-name"
              className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold"
            >
              {pt.projectName}
            </Label>
            <Input
              id="proj-name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Warsaw Tech Hub Phase II"
              className={goldInput}
              data-ocid="input-project-name"
            />
            {errors.name && (
              <p className="text-destructive text-xs font-body">
                {errors.name}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label
              htmlFor="proj-desc"
              className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold"
            >
              {pt.description}
            </Label>
            <Textarea
              id="proj-desc"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Describe the investment opportunity..."
              rows={3}
              className={`${goldInput} resize-none`}
              data-ocid="input-project-description"
            />
            {errors.description && (
              <p className="text-destructive text-xs font-body">
                {errors.description}
              </p>
            )}
          </div>

          {/* Return & Timeline */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="proj-return"
                className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold"
              >
                {pt.expectedReturnPct}
              </Label>
              <Input
                id="proj-return"
                type="number"
                min="0.01"
                max="100"
                step="0.01"
                value={form.expectedReturnPercent}
                onChange={(e) => set("expectedReturnPercent", e.target.value)}
                placeholder="e.g. 12.5"
                className={goldInput}
                data-ocid="input-return-percent"
              />
              {errors.expectedReturnPercent && (
                <p className="text-destructive text-xs font-body">
                  {errors.expectedReturnPercent}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="proj-timeline"
                className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold"
              >
                {pt.timelineMonths}
              </Label>
              <Input
                id="proj-timeline"
                type="number"
                min="1"
                step="1"
                value={form.timelineMonths}
                onChange={(e) => set("timelineMonths", e.target.value)}
                placeholder="e.g. 24"
                className={goldInput}
                data-ocid="input-timeline-months"
              />
              {errors.timelineMonths && (
                <p className="text-destructive text-xs font-body">
                  {errors.timelineMonths}
                </p>
              )}
            </div>
          </div>

          {/* Min Investment & Risk */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="proj-min"
                className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold"
              >
                {pt.minimumInvestment}
              </Label>
              <Input
                id="proj-min"
                type="number"
                min="1"
                step="1"
                value={form.minimumInvestment}
                onChange={(e) => set("minimumInvestment", e.target.value)}
                placeholder="e.g. 25000"
                className={goldInput}
                data-ocid="input-minimum-investment"
              />
              {errors.minimumInvestment && (
                <p className="text-destructive text-xs font-body">
                  {errors.minimumInvestment}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold">
                {pt.riskLevelLabel}
              </Label>
              <Select
                value={form.riskLevel}
                onValueChange={(v) => set("riskLevel", v)}
              >
                <SelectTrigger
                  className={goldInput}
                  data-ocid="select-risk-level"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  style={{
                    background: "oklch(0.10 0.002 60)",
                    border: "1px solid oklch(0.675 0.115 62 / 0.25)",
                  }}
                >
                  <SelectItem value="Low">{pt.low}</SelectItem>
                  <SelectItem value="Medium">{pt.medium}</SelectItem>
                  <SelectItem value="High">{pt.high}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter
            className="pt-2 gap-2"
            style={{ borderTop: "1px solid oklch(0.675 0.115 62 / 0.1)" }}
          >
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="btn-gold opacity-60 hover:opacity-100 text-sm"
              data-ocid="btn-cancel-project"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="btn-gold text-sm"
              style={
                isPending
                  ? { opacity: 0.6, cursor: "not-allowed" }
                  : {
                      background: "oklch(0.675 0.115 62 / 0.1)",
                      boxShadow: "0 0 20px oklch(0.675 0.115 62 / 0.15)",
                    }
              }
              data-ocid="btn-save-project"
            >
              {isPending
                ? isEditing
                  ? pt.saving
                  : pt.adding
                : isEditing
                  ? t.common.save
                  : pt.addProject}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Delete confirmation dialog ─────────────────────────────────────────────────

interface DeleteDialogProps {
  project: Investment | null;
  onClose: () => void;
  onConfirm: () => void;
  isPending: boolean;
}

function DeleteDialog({
  project,
  onClose,
  onConfirm,
  isPending,
}: DeleteDialogProps) {
  const { t } = useLocale();
  const pt = t.portal.admin;

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-sm border-0 p-0 overflow-hidden"
        style={{
          background: "oklch(0.10 0.002 60)",
          border: "1px solid oklch(0.58 0.22 22 / 0.35)",
          boxShadow: "0 24px 64px oklch(0 0 0 / 0.7)",
        }}
        data-ocid="delete-confirm-modal"
      >
        <div
          className="px-6 py-4"
          style={{ borderBottom: "1px solid oklch(0.58 0.22 22 / 0.2)" }}
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2 text-sm uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              {pt.deleteProject}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-body text-xs mt-0.5">
              Remove{" "}
              <span className="text-foreground font-semibold">
                {project?.name}
              </span>{" "}
              from the portal? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
        </div>
        <DialogFooter className="px-6 py-4 gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="btn-gold text-xs"
            data-ocid="btn-cancel-delete"
          >
            {t.common.cancel}
          </button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isPending}
            className="uppercase tracking-wide text-xs font-display font-semibold"
            data-ocid="btn-confirm-delete"
          >
            {isPending ? pt.deleting : pt.deleteProject}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Loading skeleton ───────────────────────────────────────────────────────────

function TableSkeleton() {
  return (
    <div className="space-y-2" data-ocid="table-skeleton">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 rounded-lg glass-card"
        >
          <Skeleton className="h-4 w-48 bg-muted/60" />
          <Skeleton className="h-4 w-16 bg-muted/60 ml-auto" />
          <Skeleton className="h-5 w-14 bg-muted/60" />
          <Skeleton className="h-4 w-20 bg-muted/60" />
          <Skeleton className="h-8 w-16 bg-muted/60" />
          <Skeleton className="h-8 w-16 bg-muted/60" />
        </div>
      ))}
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────────

export function InvestmentAdminPage() {
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();
  const { data: investments = [], isLoading, isError } = useListInvestments();
  const removeMutation = useRemoveInvestment();
  const { t, formatCurrency } = useLocale();
  const pt = t.portal.admin;

  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Investment | null>(null);
  const [deletingProject, setDeletingProject] = useState<Investment | null>(
    null,
  );

  if (!isAdminLoading && !isAdmin) {
    return <Navigate to="/portal/projects" />;
  }

  function openAddForm() {
    setEditingProject(null);
    setFormOpen(true);
  }

  function openEditForm(project: Investment) {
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
      toast.success("Project removed successfully");
    } catch {
      toast.error("Failed to remove project");
    } finally {
      setDeletingProject(null);
    }
  }

  return (
    <div className="p-6 space-y-6" data-ocid="investment-admin-page">
      <SectionHeader
        title={pt.pageTitle}
        subtitle={pt.pageSubtitle}
        actions={
          <button
            type="button"
            onClick={openAddForm}
            className="btn-gold flex items-center gap-2 text-xs"
            data-ocid="btn-add-project"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            {pt.addNewProject}
          </button>
        }
      />

      {/* Error state */}
      {isError && (
        <div
          className="flex items-center gap-3 p-4 rounded-lg"
          style={{
            background: "oklch(0.58 0.22 22 / 0.08)",
            border: "1px solid oklch(0.58 0.22 22 / 0.25)",
          }}
          data-ocid="table-error"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 text-destructive" />
          <span className="font-body text-sm text-destructive">
            Failed to load investment projects. Please refresh the page.
          </span>
        </div>
      )}

      {isLoading && <TableSkeleton />}

      {/* Empty state */}
      {!isLoading && !isError && investments.length === 0 && (
        <div
          className="flex flex-col items-center justify-center gap-5 py-20 rounded-xl"
          style={{
            border: "1px dashed oklch(0.675 0.115 62 / 0.25)",
            background: "oklch(0.10 0.002 60 / 0.5)",
          }}
          data-ocid="empty-state"
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{
              background: "oklch(0.675 0.115 62 / 0.08)",
              border: "1px solid oklch(0.675 0.115 62 / 0.2)",
            }}
          >
            <PlusCircle className="w-7 h-7 text-gold" />
          </div>
          <div className="text-center">
            <p className="font-display font-semibold text-foreground uppercase tracking-wide text-sm">
              No investment projects yet
            </p>
            <p className="text-muted-foreground font-body text-xs mt-1.5">
              Add your first project to make it visible on the investor portal.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddForm}
            className="btn-gold flex items-center gap-2 text-xs"
            data-ocid="btn-empty-add-project"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            {pt.addNewProject}
          </button>
        </div>
      )}

      {/* Projects table */}
      {!isLoading && !isError && investments.length > 0 && (
        <div
          className="rounded-xl overflow-hidden"
          style={{
            border: "1px solid oklch(0.675 0.115 62 / 0.18)",
            background: "oklch(0.10 0.002 60)",
          }}
          data-ocid="projects-table"
        >
          {/* Table header */}
          <div
            className="px-5 py-3 flex items-center justify-between"
            style={{
              borderBottom: "1px solid oklch(0.675 0.115 62 / 0.14)",
              background: "oklch(0.675 0.115 62 / 0.04)",
            }}
          >
            <span className="text-muted-foreground text-xs font-display uppercase tracking-widest">
              {investments.length} project{investments.length !== 1 ? "s" : ""}
            </span>
            <div className="flex items-center gap-3 text-[10px] font-display uppercase tracking-wider text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success/70 inline-block" />
                {pt.low}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-warning/70 inline-block" />
                {pt.medium}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-destructive/70 inline-block" />
                {pt.high}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr
                  style={{
                    borderBottom: "1px solid oklch(0.675 0.115 62 / 0.1)",
                  }}
                >
                  <th className="text-left px-5 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60">
                    {pt.projectName}
                  </th>
                  <th className="text-right px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60">
                    Return %
                  </th>
                  <th className="text-center px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60">
                    {pt.riskLevelLabel}
                  </th>
                  <th className="text-right px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60">
                    Min Investment
                  </th>
                  <th className="text-right px-4 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60">
                    Timeline
                  </th>
                  <th className="text-right px-5 py-3 text-[10px] font-display font-semibold uppercase tracking-widest text-gold/60">
                    {t.common.actions}
                  </th>
                </tr>
              </thead>
              <tbody>
                {investments.map((project, idx) => (
                  <tr
                    key={project.id.toString()}
                    className="transition-colors duration-150"
                    style={{
                      borderBottom:
                        idx < investments.length - 1
                          ? "1px solid oklch(0.675 0.115 62 / 0.07)"
                          : undefined,
                      background:
                        idx % 2 === 1
                          ? "oklch(0.675 0.115 62 / 0.02)"
                          : undefined,
                    }}
                    data-ocid={`row-project-${idx + 1}`}
                  >
                    <td className="px-5 py-4 min-w-0">
                      <p className="font-display font-semibold text-foreground truncate max-w-[220px] text-sm">
                        {project.name}
                      </p>
                      <p className="font-body text-xs text-muted-foreground mt-0.5 truncate max-w-[220px]">
                        {project.description}
                      </p>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="font-mono text-gold font-semibold text-sm">
                        {project.expectedReturnPercent.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <RiskBadge level={project.riskLevel as RiskLevel} />
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-foreground text-sm">
                      {formatCurrency(project.minimumInvestment)}
                    </td>
                    <td className="px-4 py-4 text-right font-body text-muted-foreground text-sm">
                      {project.timelineMonths.toString()} mo
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditForm(project)}
                          className="btn-gold flex items-center gap-1.5 text-xs py-1.5 px-3"
                          data-ocid={`btn-edit-project-${idx + 1}`}
                        >
                          <Edit2 className="w-3 h-3" />
                          {t.common.edit}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingProject(project)}
                          className="flex items-center gap-1.5 text-xs py-1.5 px-3 rounded font-display font-semibold uppercase tracking-wide transition-smooth"
                          style={{
                            border: "1px solid oklch(0.58 0.22 22 / 0.4)",
                            color: "oklch(0.58 0.22 22)",
                            background: "transparent",
                          }}
                          data-ocid={`btn-delete-project-${idx + 1}`}
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {formOpen && (
        <ProjectFormModal
          open={formOpen}
          onClose={closeForm}
          editingProject={editingProject}
        />
      )}

      <DeleteDialog
        project={deletingProject}
        onClose={() => setDeletingProject(null)}
        onConfirm={handleDelete}
        isPending={removeMutation.isPending}
      />
    </div>
  );
}
