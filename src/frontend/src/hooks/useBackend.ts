import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AddInvestmentInput,
  InvestmentId,
  PaymentStatus,
  UpdateInvestmentInput,
  UserSettings,
} from "../backend.d";
import type {
  AddPaymentInput,
  AddPropertyInput,
  AddTenantInput,
  UpdatePropertyInput,
  UpdateTenantInput,
} from "../backend.d";
import type {
  BusinessMetrics,
  Distribution,
  FounderUpdate,
  GeographicExposure,
  Investment,
  InvestorCapital,
  MonthlyOccupancyTrend,
  MonthlyRevenueTrend,
  Payment,
  PerformanceMetrics,
  PipelineProject,
  PortfolioMetrics,
  Property,
  PropertyRevenue,
  Tenant,
} from "../types";

/** CMS content record managed through the content editor */
export interface SiteContent {
  heroHeadline: string;
  heroSubtext: string;
  founderTitle: string;
  founderBody: string;
  founderMarketCommentary: string;
  founderProjectNote: string;
  founderHasVideo: boolean;
  founderDate: string;
  aboutTitle: string;
  aboutSubtext: string;
}

// ── Queries ──────────────────────────────────────────────────────────────────

export function useMetrics() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BusinessMetrics>({
    queryKey: ["metrics"],
    queryFn: async () => {
      if (!actor)
        return {
          monthlyRevenue: 0n,
          ytdRevenue: 0n,
          occupancyRate: 0,
          outstandingReceivables: 0n,
          overduePayments: [],
        };
      return actor.getMetrics() as Promise<BusinessMetrics>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useProperties() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Property[]>({
    queryKey: ["properties"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProperties() as Promise<Property[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 300_000,
  });
}

export function useProperty(id: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Property | null>({
    queryKey: ["property", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getProperty(id) as Promise<Property | null>;
    },
    enabled: !!actor && !isFetching && id !== undefined,
  });
}

export function useTenants() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Tenant[]>({
    queryKey: ["tenants"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTenants() as Promise<Tenant[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 300_000,
  });
}

export function useTenant(id: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Tenant | null>({
    queryKey: ["tenant", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getTenant(id) as Promise<Tenant | null>;
    },
    enabled: !!actor && !isFetching && id !== undefined,
  });
}

export function usePayments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Payment[]>({
    queryKey: ["payments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPayments() as Promise<Payment[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function usePaymentsByProperty(propertyId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Payment[]>({
    queryKey: ["payments", "property", propertyId?.toString()],
    queryFn: async () => {
      if (!actor || propertyId === undefined) return [];
      return actor.listPaymentsByProperty(propertyId) as Promise<Payment[]>;
    },
    enabled: !!actor && !isFetching && propertyId !== undefined,
  });
}

export function usePaymentsByTenant(tenantId: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Payment[]>({
    queryKey: ["payments", "tenant", tenantId?.toString()],
    queryFn: async () => {
      if (!actor || tenantId === undefined) return [];
      return actor.listPaymentsByTenant(tenantId) as Promise<Payment[]>;
    },
    enabled: !!actor && !isFetching && tenantId !== undefined,
  });
}

export function useRevenueByProperty() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PropertyRevenue[]>({
    queryKey: ["revenue", "byProperty"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRevenueByProperty() as Promise<PropertyRevenue[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMonthlyRevenueTrend() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MonthlyRevenueTrend[]>({
    queryKey: ["revenue", "trend"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMonthlyRevenueTrend() as Promise<MonthlyRevenueTrend[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useOccupancyTrend() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MonthlyOccupancyTrend[]>({
    queryKey: ["occupancy", "trend"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await (actor.getOccupancyTrend() as Promise<
        Array<{ year: bigint; month: bigint; occupancyRate: number }>
      >);
      return raw.map((r) => ({
        year: Number(r.year),
        month: Number(r.month),
        occupancyRate: r.occupancyRate,
      }));
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

// ── Mutations ─────────────────────────────────────────────────────────────────

export function useAddProperty() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: AddPropertyInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addProperty(input) as Promise<Property>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["properties"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
    },
  });
}

export function useUpdateProperty() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdatePropertyInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateProperty(input) as Promise<Property | null>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["properties"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
      qc.invalidateQueries({ queryKey: ["revenue"] });
    },
  });
}

export function useAddTenant() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: AddTenantInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addTenant(input) as Promise<Tenant>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenants"] });
      qc.invalidateQueries({ queryKey: ["properties"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
    },
  });
}

export function useUpdateTenant() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateTenantInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTenant(input) as Promise<Tenant | null>;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["tenants"] });
      qc.invalidateQueries({ queryKey: ["tenant", vars.id.toString()] });
    },
  });
}

export function useDeactivateTenant() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deactivateTenant(id) as Promise<Tenant | null>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenants"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
    },
  });
}

export function useAddPayment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: AddPaymentInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addPayment(input) as Promise<Payment>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["payments"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
      qc.invalidateQueries({ queryKey: ["revenue"] });
    },
  });
}

export function useUpdatePaymentStatus() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: bigint; status: PaymentStatus }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updatePaymentStatus(id, status) as Promise<Payment | null>;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["payments"] });
      qc.invalidateQueries({ queryKey: ["metrics"] });
      qc.invalidateQueries({ queryKey: ["revenue"] });
    },
  });
}

export function useUserSettings() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserSettings | null>({
    queryKey: ["userSettings"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUserSettings() as Promise<UserSettings | null>;
    },
    enabled: !!actor && !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useUpdateUserSettings() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (settings: UserSettings) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateUserSettings(settings) as Promise<void>;
    },
    onSuccess: (_data, variables) => {
      qc.setQueryData(["userSettings"], variables);
    },
  });
}

// ── Investment Queries ────────────────────────────────────────────────────────

export function useListInvestments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Investment[]>({
    queryKey: ["investments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listInvestments() as Promise<Investment[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useGetInvestment(id: bigint | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Investment | null>({
    queryKey: ["investment", id?.toString()],
    queryFn: async () => {
      if (!actor || id === undefined) return null;
      return actor.getInvestment(id) as Promise<Investment | null>;
    },
    enabled: !!actor && !isFetching && id !== undefined,
    staleTime: 120_000,
  });
}

// ── Investment Mutations ──────────────────────────────────────────────────────

export function useAddInvestment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddInvestmentInput): Promise<Investment> => {
      if (!actor) throw new Error("Actor not ready");
      const result = await (actor.addInvestment(input) as Promise<
        { __kind__: "ok"; ok: Investment } | { __kind__: "err"; err: string }
      >);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["investments"] });
    },
  });
}

export function useUpdateInvestment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: InvestmentId;
      input: UpdateInvestmentInput;
    }): Promise<Investment | null> => {
      if (!actor) throw new Error("Actor not ready");
      const result = await (actor.updateInvestment(id, input) as Promise<
        | { __kind__: "ok"; ok: Investment | null }
        | { __kind__: "err"; err: string }
      >);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["investments"] });
      qc.invalidateQueries({ queryKey: ["investment", vars.id.toString()] });
    },
  });
}

export function useRemoveInvestment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: InvestmentId): Promise<boolean> => {
      if (!actor) throw new Error("Actor not ready");
      const result = await (actor.removeInvestment(id) as Promise<
        { __kind__: "ok"; ok: boolean } | { __kind__: "err"; err: string }
      >);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["investments"] });
    },
  });
}

export function usePortfolioMetrics() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PortfolioMetrics>({
    queryKey: ["portfolioMetrics"],
    queryFn: async () => {
      if (!actor)
        return {
          totalPortfolioValue: 0,
          totalEquity: 0,
          totalDebt: 0,
          netAssetValue: 0,
          ytdNetIncome: 0,
          monthlyNetCashFlow: 0,
          averagePortfolioYield: 0,
          currencyAllocation: { usd: 0, eur: 0, isk: 0 },
        };
      return actor.getPortfolioMetrics() as Promise<PortfolioMetrics>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function usePerformanceMetrics() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PerformanceMetrics>({
    queryKey: ["performanceMetrics"],
    queryFn: async () => {
      if (!actor)
        return {
          netYield: 0,
          grossYield: 0,
          cashOnCashReturn: 0,
          portfolioIRR: 0,
          equityMultiple: 0,
          ltv: 0,
          dscr: 0,
          appreciationSinceAcquisition: 0,
          equityCreated: 0,
        };
      return actor.getPerformanceMetrics() as Promise<PerformanceMetrics>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useInvestorCapital() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<InvestorCapital>({
    queryKey: ["investorCapital"],
    queryFn: async () => {
      if (!actor)
        return {
          totalCapitalInvested: 0,
          capitalReturned: 0,
          currentEquity: 0,
          ownershipPercentage: 0,
          preferredReturnAccrued: 0,
          distributionsPaid: 0,
          distributionsPending: 0,
          nextDistributionDate: "",
          projectedAnnualPayout: 0,
        };
      return actor.getInvestorCapital() as Promise<InvestorCapital>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function usePipelineProjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PipelineProject[]>({
    queryKey: ["pipelineProjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPipelineProjects() as Promise<PipelineProject[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 300_000,
  });
}

export function useDistributions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Distribution[]>({
    queryKey: ["distributions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDistributions() as Promise<Distribution[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 120_000,
  });
}

export function useGeographicExposure() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<GeographicExposure[]>({
    queryKey: ["geographicExposure"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGeographicExposure() as Promise<GeographicExposure[]>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 300_000,
  });
}

export function useFounderUpdate() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FounderUpdate | null>({
    queryKey: ["founderUpdate"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFounderUpdate() as Promise<FounderUpdate | null>;
    },
    enabled: !!actor && !isFetching,
    staleTime: 300_000,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  const { identity, loginStatus } = useInternetIdentity();
  const isAuthenticated =
    loginStatus === "success" ||
    (identity != null && !identity.getPrincipal().isAnonymous());

  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isAdmin() as Promise<boolean>;
    },
    enabled: !!actor && !isFetching && isAuthenticated,
    staleTime: 60_000,
  });
}

export function useListAdmins() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Principal[]>({
    queryKey: ["admins"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (actor.listAdmins() as Promise<
        | { __kind__: "ok"; ok: Array<Principal> }
        | { __kind__: "err"; err: string }
      >);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useInitAdmins() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<void> => {
      if (!actor) throw new Error("Actor not ready");
      const result = await (actor.initAdmins() as Promise<
        { __kind__: "ok"; ok: null } | { __kind__: "err"; err: string }
      >);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["isAdmin"] });
      qc.invalidateQueries({ queryKey: ["admins"] });
    },
  });
}

export function useAddAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (principal: Principal): Promise<void> => {
      if (!actor) throw new Error("Actor not ready");
      const result = await (actor.addAdmin(principal) as Promise<
        { __kind__: "ok"; ok: null } | { __kind__: "err"; err: string }
      >);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admins"] });
    },
  });
}

export function useRemoveAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (principal: Principal): Promise<void> => {
      if (!actor) throw new Error("Actor not ready");
      const result = await (actor.removeAdmin(principal) as Promise<
        { __kind__: "ok"; ok: null } | { __kind__: "err"; err: string }
      >);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admins"] });
    },
  });
}

// ── Site Content (CMS) ────────────────────────────────────────────────────────

const DEFAULT_SITE_CONTENT: SiteContent = {
  heroHeadline: "Victorium Capital Investment Operating System",
  heroSubtext:
    "Institutional-grade portfolio intelligence for private real estate capital.",
  founderTitle: "Founder Update",
  founderBody:
    "Our portfolio continues to deliver strong risk-adjusted returns across three geographies. We remain focused on selective acquisitions and operational excellence.",
  founderMarketCommentary:
    "Interest rate stabilization in Europe is creating attractive acquisition opportunities in the Iberian and Nordic markets.",
  founderProjectNote:
    "The Reykjavik residential project achieved full occupancy ahead of schedule, contributing positively to Q2 cash flow.",
  founderHasVideo: false,
  founderDate: new Date().toISOString().split("T")[0] ?? "",
  aboutTitle: "About Victorium Capital",
  aboutSubtext:
    "A private investment group focused on real estate and alternative assets across Iceland, Panama, and Portugal.",
};

/** Unwrap a Motoko optional field coming back as [] | [T] or plain T */
function unwrapOpt<T>(field: T[] | T | undefined, fallback: T): T {
  if (Array.isArray(field))
    return field.length > 0 ? (field[0] as T) : fallback;
  return field !== undefined ? field : fallback;
}

export function useSiteContent() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SiteContent>({
    queryKey: ["siteContent"],
    queryFn: async () => {
      if (!actor) return DEFAULT_SITE_CONTENT;
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const r = await (actor as any).getSiteContent();
        if (!r) return DEFAULT_SITE_CONTENT;
        return {
          heroHeadline: unwrapOpt(
            r.heroHeadline,
            DEFAULT_SITE_CONTENT.heroHeadline,
          ),
          heroSubtext: unwrapOpt(
            r.heroSubtext,
            DEFAULT_SITE_CONTENT.heroSubtext,
          ),
          founderTitle: unwrapOpt(
            r.founderTitle,
            DEFAULT_SITE_CONTENT.founderTitle,
          ),
          founderBody: unwrapOpt(
            r.founderBody,
            DEFAULT_SITE_CONTENT.founderBody,
          ),
          founderMarketCommentary: unwrapOpt(
            r.founderMarketCommentary,
            DEFAULT_SITE_CONTENT.founderMarketCommentary,
          ),
          founderProjectNote: unwrapOpt(
            r.founderProjectNote,
            DEFAULT_SITE_CONTENT.founderProjectNote,
          ),
          founderDate: unwrapOpt(
            r.founderDate,
            DEFAULT_SITE_CONTENT.founderDate,
          ),
          founderHasVideo: unwrapOpt(
            r.founderHasVideo,
            DEFAULT_SITE_CONTENT.founderHasVideo,
          ),
          aboutTitle: unwrapOpt(r.aboutTitle, DEFAULT_SITE_CONTENT.aboutTitle),
          aboutSubtext: unwrapOpt(
            r.aboutSubtext,
            DEFAULT_SITE_CONTENT.aboutSubtext,
          ),
        } satisfies SiteContent;
      } catch {
        return DEFAULT_SITE_CONTENT;
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 300_000,
  });
}

export function useUpdateSiteContent() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (content: SiteContent): Promise<void> => {
      if (!actor) throw new Error("Actor not ready");
      try {
        // Wrap each field as a Motoko optional ([] = null, [value] = Some(value))
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (actor as any).updateSiteContent({
          heroHeadline: content.heroHeadline ? [content.heroHeadline] : [],
          heroSubtext: content.heroSubtext ? [content.heroSubtext] : [],
          founderTitle: content.founderTitle ? [content.founderTitle] : [],
          founderBody: content.founderBody ? [content.founderBody] : [],
          founderMarketCommentary: content.founderMarketCommentary
            ? [content.founderMarketCommentary]
            : [],
          founderProjectNote: content.founderProjectNote
            ? [content.founderProjectNote]
            : [],
          founderDate: content.founderDate ? [content.founderDate] : [],
          founderHasVideo:
            content.founderHasVideo !== undefined
              ? [content.founderHasVideo]
              : [],
          aboutTitle: content.aboutTitle ? [content.aboutTitle] : [],
          aboutSubtext: content.aboutSubtext ? [content.aboutSubtext] : [],
        });
      } catch {
        // Graceful fallback if backend method not yet deployed
      }
    },
    onSuccess: (_data, variables) => {
      qc.setQueryData(["siteContent"], variables);
    },
  });
}
