import type {
  AddInvestmentInput,
  AddPaymentInput,
  AddPropertyInput,
  AddTenantInput,
  BusinessMetrics as BackendBusinessMetrics,
  MonthlyRevenueTrend as BackendMonthlyRevenueTrend,
  OverduePayment as BackendOverduePayment,
  Payment as BackendPayment,
  Property as BackendProperty,
  PropertyRevenue as BackendPropertyRevenue,
  Tenant as BackendTenant,
  InvestmentId,
  PaymentStatus,
  PropertyStatus,
  RiskLevel,
  UpdateInvestmentInput,
  UpdatePropertyInput,
  UpdateTenantInput,
} from "../backend.d";

export type {
  PaymentStatus,
  PropertyStatus,
  RiskLevel,
  InvestmentId,
  AddPropertyInput,
  AddTenantInput,
  AddPaymentInput,
  UpdatePropertyInput,
  UpdateTenantInput,
  AddInvestmentInput,
  UpdateInvestmentInput,
};

export interface Property {
  id: bigint;
  name: string;
  address: string;
  monthlyRent: bigint;
  status: PropertyStatus;
  tenantId?: bigint;
}

export interface Tenant {
  id: bigint;
  name: string;
  email: string;
  phone: string;
  propertyId: bigint;
  moveInDate: bigint;
  active: boolean;
}

export interface Payment {
  id: bigint;
  tenantId: bigint;
  propertyId: bigint;
  amount: bigint;
  date: bigint;
  status: PaymentStatus;
}

export interface BusinessMetrics {
  monthlyRevenue: bigint;
  ytdRevenue: bigint;
  occupancyRate: number;
  outstandingReceivables: bigint;
  overduePayments: OverduePayment[];
}

export interface PropertyRevenue {
  propertyId: bigint;
  propertyName: string;
  revenue: bigint;
}

export interface MonthlyRevenueTrend {
  year: bigint;
  month: bigint;
  revenue: bigint;
}

export interface MonthlyOccupancyTrend {
  year: number;
  month: number;
  occupancyRate: number;
}

export interface OverduePayment {
  paymentId: bigint;
  tenantId: bigint;
  propertyId: bigint;
  amount: bigint;
  date: bigint;
}

export interface Investment {
  id: bigint;
  name: string;
  description: string;
  expectedReturnPercent: number;
  timelineMonths: bigint;
  minimumInvestment: number;
  riskLevel: RiskLevel;
  createdAt: bigint;
}

// Re-export backend types as-is for convenience
export type {
  BackendProperty,
  BackendTenant,
  BackendPayment,
  BackendBusinessMetrics,
  BackendPropertyRevenue,
  BackendMonthlyRevenueTrend,
  BackendOverduePayment,
};

export type SortDirection = "asc" | "desc";

export interface SortState<T extends string> {
  key: T;
  direction: SortDirection;
}

// ── Investment OS Types ──────────────────────────────────────────────────────

export interface PortfolioMetrics {
  totalPortfolioValue: number;
  totalEquity: number;
  totalDebt: number;
  netAssetValue: number;
  ytdNetIncome: number;
  monthlyNetCashFlow: number;
  averagePortfolioYield: number;
  currencyAllocation: { usd: number; eur: number; isk: number };
}

export interface PerformanceMetrics {
  netYield: number;
  grossYield: number;
  cashOnCashReturn: number;
  portfolioIRR: number;
  equityMultiple: number;
  ltv: number;
  dscr: number;
  appreciationSinceAcquisition: number;
  equityCreated: number;
}

export interface InvestorCapital {
  totalCapitalInvested: number;
  capitalReturned: number;
  currentEquity: number;
  ownershipPercentage: number;
  preferredReturnAccrued: number;
  distributionsPaid: number;
  distributionsPending: number;
  nextDistributionDate: string;
  projectedAnnualPayout: number;
}

export type PipelineStage =
  | "UnderAcquisition"
  | "ActiveRenovation"
  | "UnderConstruction"
  | "Stabilized"
  | "ExitCandidate"
  | "PlannedPipeline";

export interface PipelineProject {
  id: bigint;
  name: string;
  location: string;
  stage: PipelineStage;
  expectedCompletion: string;
  expectedROI: number;
  capitalRequired: number;
  currentProgress: bigint;
  description: string;
}

export interface Distribution {
  id: bigint;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Scheduled";
  description: string;
}

export interface GeographicExposure {
  country: string;
  portfolioValuePercent: number;
  income: number;
  equity: number;
  currency: string;
}

export interface FounderUpdate {
  date: string;
  title: string;
  body: string;
  marketCommentary: string;
  projectNote: string;
  hasVideo: boolean;
}
