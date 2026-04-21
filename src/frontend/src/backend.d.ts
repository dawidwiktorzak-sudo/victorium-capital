import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface Tenant {
    id: TenantId;
    active: boolean;
    name: string;
    propertyId: PropertyId;
    email: string;
    phone: string;
    moveInDate: Timestamp;
}
export type InvestmentId = bigint;
export type Currency = string;
export interface PerformanceMetrics {
    ltv: number;
    cashOnCashReturn: number;
    dscr: number;
    grossYield: number;
    portfolioIRR: number;
    equityMultiple: number;
    equityCreated: number;
    netYield: number;
    appreciationSinceAcquisition: number;
}
export type Language = string;
export interface Investment {
    id: InvestmentId;
    expectedReturnPercent: number;
    minimumInvestment: number;
    timelineMonths: bigint;
    name: string;
    createdAt: Timestamp;
    description: string;
    riskLevel: RiskLevel;
}
export interface MonthlyRevenueTrend {
    month: bigint;
    revenue: bigint;
    year: bigint;
}
export interface InvestorCapital {
    preferredReturnAccrued: number;
    nextDistributionDate: string;
    distributionsPending: number;
    currentEquity: number;
    distributionsPaid: number;
    projectedAnnualPayout: number;
    totalCapitalInvested: number;
    capitalReturned: number;
    ownershipPercentage: number;
}
export interface Property {
    id: PropertyId;
    status: PropertyStatus;
    name: string;
    tenantId?: TenantId;
    address: string;
    monthlyRent: bigint;
}
export interface PortfolioMetrics {
    ytdNetIncome: number;
    totalPortfolioValue: number;
    netAssetValue: number;
    totalDebt: number;
    totalEquity: number;
    averagePortfolioYield: number;
    monthlyNetCashFlow: number;
    currencyAllocation: CurrencyAllocation;
}
export interface UpdateTenantInput {
    id: TenantId;
    name: string;
    propertyId: PropertyId;
    email: string;
    phone: string;
    moveInDate: Timestamp;
}
export interface MonthlyOccupancyTrend {
    month: bigint;
    year: bigint;
    occupancyRate: number;
}
export interface PropertyRevenue {
    revenue: bigint;
    propertyName: string;
    propertyId: PropertyId;
}
export interface PipelineProject {
    id: bigint;
    name: string;
    currentProgress: bigint;
    description: string;
    stage: PipelineStage;
    capitalRequired: number;
    expectedCompletion: string;
    expectedROI: number;
    location: string;
}
export interface SiteContent {
    founderProjectNote: string;
    founderBody: string;
    founderDate: string;
    founderMarketCommentary: string;
    aboutTitle: string;
    founderTitle: string;
    founderHasVideo: boolean;
    heroHeadline: string;
    aboutSubtext: string;
    heroSubtext: string;
}
export interface UpdatePropertyInput {
    id: PropertyId;
    status: PropertyStatus;
    name: string;
    tenantId?: TenantId;
    address: string;
    monthlyRent: bigint;
}
export interface GeographicExposure {
    country: string;
    portfolioValuePercent: number;
    income: number;
    currency: string;
    equity: number;
}
export type TenantId = bigint;
export interface AddTenantInput {
    name: string;
    propertyId: PropertyId;
    email: string;
    phone: string;
    moveInDate: Timestamp;
}
export interface SiteContentInput {
    founderProjectNote?: string;
    founderBody?: string;
    founderDate?: string;
    founderMarketCommentary?: string;
    aboutTitle?: string;
    founderTitle?: string;
    founderHasVideo?: boolean;
    heroHeadline?: string;
    aboutSubtext?: string;
    heroSubtext?: string;
}
export interface AddInvestmentInput {
    expectedReturnPercent: number;
    minimumInvestment: number;
    timelineMonths: bigint;
    name: string;
    description: string;
    riskLevel: RiskLevel;
}
export interface Payment {
    id: PaymentId;
    status: PaymentStatus;
    date: Timestamp;
    propertyId: PropertyId;
    tenantId: TenantId;
    amount: bigint;
}
export interface Distribution {
    id: bigint;
    status: DistributionStatus;
    date: string;
    description: string;
    amount: number;
}
export interface AddPropertyInput {
    name: string;
    address: string;
    monthlyRent: bigint;
}
export interface OverduePayment {
    date: bigint;
    propertyId: PropertyId;
    tenantId: bigint;
    paymentId: bigint;
    amount: bigint;
}
export type PropertyId = bigint;
export type PaymentId = bigint;
export interface FounderUpdate {
    title: string;
    projectNote: string;
    body: string;
    date: string;
    marketCommentary: string;
    hasVideo: boolean;
}
export interface CurrencyAllocation {
    eur: number;
    isk: number;
    usd: number;
}
export interface UserSettings {
    language: Language;
    currency: Currency;
}
export interface AddPaymentInput {
    status: PaymentStatus;
    date: Timestamp;
    propertyId: PropertyId;
    tenantId: TenantId;
    amount: bigint;
}
export interface BusinessMetrics {
    overduePayments: Array<OverduePayment>;
    outstandingReceivables: bigint;
    occupancyRate: number;
    ytdRevenue: bigint;
    monthlyRevenue: bigint;
}
export interface UpdateInvestmentInput {
    id: InvestmentId;
    expectedReturnPercent?: number;
    minimumInvestment?: number;
    timelineMonths?: bigint;
    name?: string;
    description?: string;
    riskLevel?: RiskLevel;
}
export enum DistributionStatus {
    Paid = "Paid",
    Scheduled = "Scheduled",
    Pending = "Pending"
}
export enum PaymentStatus {
    Overdue = "Overdue",
    Received = "Received",
    Pending = "Pending"
}
export enum PipelineStage {
    ExitCandidate = "ExitCandidate",
    UnderConstruction = "UnderConstruction",
    UnderAcquisition = "UnderAcquisition",
    PlannedPipeline = "PlannedPipeline",
    ActiveRenovation = "ActiveRenovation",
    Stabilized = "Stabilized"
}
export enum PropertyStatus {
    Vacant = "Vacant",
    Occupied = "Occupied"
}
export enum RiskLevel {
    Low = "Low",
    High = "High",
    Medium = "Medium"
}
export interface backendInterface {
    addAdmin(principal: Principal): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addInvestment(input: AddInvestmentInput): Promise<{
        __kind__: "ok";
        ok: Investment;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addPayment(input: AddPaymentInput): Promise<Payment>;
    addProperty(input: AddPropertyInput): Promise<Property>;
    addTenant(input: AddTenantInput): Promise<Tenant>;
    deactivateTenant(id: TenantId): Promise<Tenant | null>;
    getFounderUpdate(): Promise<FounderUpdate | null>;
    getGeographicExposure(): Promise<Array<GeographicExposure>>;
    getInvestment(id: InvestmentId): Promise<Investment | null>;
    getInvestorCapital(): Promise<InvestorCapital>;
    getMetrics(): Promise<BusinessMetrics>;
    getMonthlyRevenueTrend(): Promise<Array<MonthlyRevenueTrend>>;
    getOccupancyTrend(): Promise<Array<MonthlyOccupancyTrend>>;
    getPerformanceMetrics(): Promise<PerformanceMetrics>;
    getPortfolioMetrics(): Promise<PortfolioMetrics>;
    getProperty(id: PropertyId): Promise<Property | null>;
    getRevenueByProperty(): Promise<Array<PropertyRevenue>>;
    getSiteContent(): Promise<SiteContent>;
    getTenant(id: TenantId): Promise<Tenant | null>;
    getUserSettings(): Promise<UserSettings | null>;
    initAdmins(): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    isAdmin(): Promise<boolean>;
    listAdmins(): Promise<{
        __kind__: "ok";
        ok: Array<Principal>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    listDistributions(): Promise<Array<Distribution>>;
    listInvestments(): Promise<Array<Investment>>;
    listPayments(): Promise<Array<Payment>>;
    listPaymentsByProperty(propertyId: PropertyId): Promise<Array<Payment>>;
    listPaymentsByTenant(tenantId: TenantId): Promise<Array<Payment>>;
    listPipelineProjects(): Promise<Array<PipelineProject>>;
    listProperties(): Promise<Array<Property>>;
    listTenants(): Promise<Array<Tenant>>;
    removeAdmin(principal: Principal): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    removeInvestment(id: InvestmentId): Promise<{
        __kind__: "ok";
        ok: boolean;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateInvestment(id: InvestmentId, input: UpdateInvestmentInput): Promise<{
        __kind__: "ok";
        ok: Investment | null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updatePaymentStatus(id: PaymentId, status: PaymentStatus): Promise<Payment | null>;
    updateProperty(input: UpdatePropertyInput): Promise<Property | null>;
    updateSiteContent(input: SiteContentInput): Promise<boolean>;
    updateTenant(input: UpdateTenantInput): Promise<Tenant | null>;
    updateUserSettings(settings: UserSettings): Promise<void>;
}
