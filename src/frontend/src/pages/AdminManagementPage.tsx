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
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddAdmin,
  useInitAdmins,
  useIsAdmin,
  useListAdmins,
  useRemoveAdmin,
} from "@/hooks/useBackend";
import { Principal } from "@icp-sdk/core/principal";
import { AlertTriangle, Crown, Shield, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { COLORS } from "../lib/colorConstants";

const GOLD = COLORS.gold;
const goldInput =
  "bg-[oklch(0.09_0.002_60)] border-[oklch(0.675_0.115_62_/_0.2)] text-foreground placeholder:text-muted-foreground focus:border-[oklch(0.675_0.115_62_/_0.65)] focus:ring-1 focus:ring-[oklch(0.675_0.115_62_/_0.25)] transition-colors duration-200";

// ── Remove confirmation dialog ─────────────────────────────────────────────────

interface RemoveDialogProps {
  principal: string | null;
  onClose: () => void;
  onConfirm: () => void;
  isPending: boolean;
}

function RemoveAdminDialog({
  principal,
  onClose,
  onConfirm,
  isPending,
}: RemoveDialogProps) {
  const short = principal
    ? `${principal.slice(0, 12)}...${principal.slice(-8)}`
    : "";
  return (
    <Dialog open={!!principal} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-sm border-0 p-0 overflow-hidden"
        style={{
          background: "oklch(0.10 0.002 60)",
          border: "1px solid oklch(0.58 0.22 22 / 0.35)",
          boxShadow: "0 24px 64px oklch(0 0 0 / 0.7)",
        }}
        data-ocid="remove-admin-confirm-modal"
      >
        <div
          className="px-6 py-4"
          style={{ borderBottom: "1px solid oklch(0.58 0.22 22 / 0.2)" }}
        >
          <DialogHeader>
            <DialogTitle className="font-display text-foreground flex items-center gap-2 text-sm uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              Remove Admin
            </DialogTitle>
            <DialogDescription className="text-muted-foreground font-body text-xs mt-0.5">
              Remove admin access for{" "}
              <span className="font-mono text-foreground">{short}</span>? They
              will lose all administrative privileges.
            </DialogDescription>
          </DialogHeader>
        </div>
        <DialogFooter className="px-6 py-4 gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="btn-gold text-xs"
            data-ocid="btn-cancel-remove-admin"
          >
            Cancel
          </button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isPending}
            className="uppercase tracking-wide text-xs font-display font-semibold"
            data-ocid="btn-confirm-remove-admin"
          >
            {isPending ? "Removing..." : "Remove Admin"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Add admin form ─────────────────────────────────────────────────────────────

function AddAdminForm() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const addAdmin = useAddAdmin();

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError("Principal is required");
      return;
    }
    try {
      const principal = Principal.fromText(trimmed);
      await addAdmin.mutateAsync(principal);
      toast.success("Admin added successfully");
      setValue("");
      setError("");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Invalid principal";
      if (msg.includes("Invalid principal") || msg.includes("fromText")) {
        setError("Invalid principal format");
      } else {
        toast.error(msg);
        setError("");
      }
    }
  }

  return (
    <form
      onSubmit={handleAdd}
      className="rounded-xl p-5 space-y-4"
      style={{
        background: "oklch(0.10 0.002 60)",
        border: "1px solid oklch(0.675 0.115 62 / 0.18)",
      }}
      data-ocid="add-admin-form"
    >
      <div className="flex items-center gap-2">
        <UserPlus className="w-4 h-4 text-gold" />
        <span className="font-display font-bold text-[10px] uppercase tracking-[0.18em] text-gold">
          Grant Admin Access
        </span>
      </div>
      <div className="space-y-1.5">
        <Label
          htmlFor="principal-input"
          className="text-[10px] font-display font-semibold uppercase tracking-widest text-gold/70"
        >
          Internet Identity Principal
        </Label>
        <div className="flex gap-2">
          <Input
            id="principal-input"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError("");
            }}
            placeholder="e.g. aaaaa-aa or 2vxsx-fae..."
            className={`${goldInput} font-mono text-sm flex-1`}
            data-ocid="input-new-admin-principal"
          />
          <button
            type="submit"
            disabled={addAdmin.isPending || !value.trim()}
            className="btn-gold text-xs shrink-0"
            style={
              addAdmin.isPending || !value.trim()
                ? { opacity: 0.4, cursor: "not-allowed" }
                : {}
            }
            data-ocid="btn-add-admin"
          >
            {addAdmin.isPending ? "Adding..." : "Add Admin"}
          </button>
        </div>
        {error && <p className="text-destructive text-xs font-body">{error}</p>}
        <p className="text-muted-foreground text-xs font-body">
          Enter the Internet Identity principal of the user you want to grant
          admin access to.
        </p>
      </div>
    </form>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────────

export function AdminManagementPage() {
  const { data: admins = [], isLoading, isError } = useListAdmins();
  const { data: isAdmin } = useIsAdmin();
  const initAdmins = useInitAdmins();
  const removeAdmin = useRemoveAdmin();
  const [removingPrincipal, setRemovingPrincipal] = useState<string | null>(
    null,
  );

  async function handleInitAdmins() {
    try {
      await initAdmins.mutateAsync();
      toast.success("You are now an admin!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to initialize admins",
      );
    }
  }

  async function handleRemove() {
    if (!removingPrincipal) return;
    try {
      const principal = Principal.fromText(removingPrincipal);
      await removeAdmin.mutateAsync(principal);
      toast.success("Admin removed successfully");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to remove admin",
      );
    } finally {
      setRemovingPrincipal(null);
    }
  }

  return (
    <div className="p-6 space-y-6" data-ocid="admin-management-page">
      <SectionHeader
        title="Access Management"
        subtitle="Control who has administrative access to the investor portal."
      />

      {/* Error state */}
      {isError && !isLoading && (
        <div
          className="flex items-center gap-3 p-4 rounded-lg"
          style={{
            background: "oklch(0.58 0.22 22 / 0.08)",
            border: "1px solid oklch(0.58 0.22 22 / 0.25)",
          }}
          data-ocid="admins-error-state"
        >
          <AlertTriangle className="w-5 h-5 shrink-0 text-destructive" />
          <span className="font-body text-sm text-destructive">
            Unable to load admin list. You may not have admin privileges yet —
            use the Initialize button below.
          </span>
        </div>
      )}

      {/* First-time setup: no admins exist yet */}
      {!isLoading && !isAdmin && !isError && admins.length === 0 && (
        <div
          className="rounded-xl p-8 flex flex-col items-center gap-5"
          style={{
            border: "1px dashed oklch(0.675 0.115 62 / 0.3)",
            background: "oklch(0.10 0.002 60 / 0.5)",
          }}
          data-ocid="init-admins-panel"
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{
              background: "oklch(0.675 0.115 62 / 0.08)",
              border: "1px solid oklch(0.675 0.115 62 / 0.2)",
            }}
          >
            <Shield className="w-8 h-8 text-gold" />
          </div>
          <div className="text-center space-y-1">
            <p className="font-display font-bold text-foreground uppercase tracking-wide text-sm">
              No admins configured
            </p>
            <p className="text-muted-foreground font-body text-sm max-w-sm">
              The admin list is empty. Click below to make yourself the first
              admin and unlock full portal management.
            </p>
          </div>
          <button
            type="button"
            onClick={handleInitAdmins}
            disabled={initAdmins.isPending}
            className="btn-gold flex items-center gap-2 text-sm"
            style={
              initAdmins.isPending
                ? { opacity: 0.6 }
                : {
                    background: "oklch(0.675 0.115 62 / 0.1)",
                    boxShadow: "0 0 24px oklch(0.675 0.115 62 / 0.15)",
                  }
            }
            data-ocid="btn-init-admins"
          >
            <Crown className="w-4 h-4" />
            {initAdmins.isPending
              ? "Initializing..."
              : "Initialize — Make Me Admin"}
          </button>
        </div>
      )}

      {/* Add admin form — only visible to current admins */}
      {isAdmin && <AddAdminForm />}

      {/* Admins table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          border: "1px solid oklch(0.675 0.115 62 / 0.18)",
          background: "oklch(0.10 0.002 60)",
        }}
        data-ocid="admins-table"
      >
        {/* Header */}
        <div
          className="px-5 py-3 flex items-center justify-between"
          style={{
            borderBottom: "1px solid oklch(0.675 0.115 62 / 0.14)",
            background: "oklch(0.675 0.115 62 / 0.04)",
          }}
        >
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-gold" />
            <span className="font-display font-bold text-[10px] uppercase tracking-[0.18em] text-gold">
              Current Admins
            </span>
          </div>
          {!isLoading && (
            <Badge
              variant="secondary"
              className="font-body text-xs"
              style={{
                background: "oklch(0.675 0.115 62 / 0.08)",
                color: GOLD,
                border: "1px solid oklch(0.675 0.115 62 / 0.2)",
              }}
            >
              {admins.length} {admins.length === 1 ? "admin" : "admins"}
            </Badge>
          )}
        </div>

        {isLoading && (
          <div className="p-4 space-y-3" data-ocid="admins-skeleton">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center gap-4 py-1">
                <Skeleton className="h-8 w-8 rounded-lg bg-muted/60" />
                <Skeleton className="h-4 flex-1 bg-muted/60" />
                <Skeleton className="h-8 w-20 bg-muted/60" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && admins.length === 0 && isAdmin && (
          <div
            className="flex flex-col items-center gap-2 py-10 text-center"
            data-ocid="admins-empty"
          >
            <Shield className="w-8 h-8 text-muted-foreground" />
            <p className="font-body text-sm text-muted-foreground">
              No admins added yet. Use the form above to grant access.
            </p>
          </div>
        )}

        {!isLoading && admins.length > 0 && (
          <div
            className="divide-y"
            style={{ borderColor: "oklch(0.675 0.115 62 / 0.08)" }}
          >
            {admins.map((principal, idx) => {
              const text = principal.toText();
              const isFirst = idx === 0;
              return (
                <div
                  key={text}
                  className="flex items-center gap-4 px-5 py-3.5 transition-colors duration-150 hover:bg-[oklch(0.675_0.115_62_/_0.03)]"
                  data-ocid={`row-admin-${idx + 1}`}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: "oklch(0.675 0.115 62 / 0.08)",
                      border: "1px solid oklch(0.675 0.115 62 / 0.18)",
                    }}
                  >
                    <Shield className="w-4 h-4 text-gold" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-sm text-foreground truncate">
                      {text}
                    </p>
                    {isFirst && (
                      <p className="text-[10px] font-display font-semibold uppercase tracking-widest mt-0.5 text-gold">
                        Owner — first admin
                      </p>
                    )}
                  </div>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setRemovingPrincipal(text)}
                      className="shrink-0 flex items-center gap-1.5 text-xs py-1.5 px-3 rounded font-display font-semibold uppercase tracking-wide transition-smooth"
                      style={{
                        border: "1px solid oklch(0.58 0.22 22 / 0.4)",
                        color: "oklch(0.58 0.22 22)",
                        background: "transparent",
                      }}
                      data-ocid={`btn-remove-admin-${idx + 1}`}
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <RemoveAdminDialog
        principal={removingPrincipal}
        onClose={() => setRemovingPrincipal(null)}
        onConfirm={handleRemove}
        isPending={removeAdmin.isPending}
      />
    </div>
  );
}
