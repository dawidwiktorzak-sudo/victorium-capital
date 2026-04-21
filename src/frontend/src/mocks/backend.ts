import type { backendInterface, SiteContentInput } from "../backend";
import { DistributionStatus, PaymentStatus, PipelineStage, PropertyStatus, RiskLevel } from "../backend";

export const mockBackend: backendInterface = {
  addPayment: async (input) => ({
    id: BigInt(100),
    status: input.status,
    date: input.date,
    propertyId: input.propertyId,
    tenantId: input.tenantId,
    amount: input.amount,
  }),

  addProperty: async (input) => ({
    id: BigInt(100),
    status: PropertyStatus.Vacant,
    name: input.name,
    address: input.address,
    monthlyRent: input.monthlyRent,
  }),

  addTenant: async (input) => ({
    id: BigInt(100),
    active: true,
    name: input.name,
    propertyId: input.propertyId,
    email: input.email,
    phone: input.phone,
    moveInDate: input.moveInDate,
  }),

  deactivateTenant: async (_id) => null,

  getMetrics: async () => ({
    overduePayments: [
      {
        date: BigInt(1769904000000000000),
        propertyId: BigInt(2),
        tenantId: BigInt(2),
        paymentId: BigInt(23),
        amount: BigInt(3100),
      },
    ],
    outstandingReceivables: BigInt(3100),
    occupancyRate: 66.7,
    ytdRevenue: BigInt(81100),
    monthlyRevenue: BigInt(5500),
  }),

  getMonthlyRevenueTrend: async () => [
    { month: BigInt(3), revenue: BigInt(4200), year: BigInt(2025) },
    { month: BigInt(4), revenue: BigInt(5500), year: BigInt(2025) },
    { month: BigInt(5), revenue: BigInt(5500), year: BigInt(2025) },
    { month: BigInt(6), revenue: BigInt(7300), year: BigInt(2025) },
    { month: BigInt(7), revenue: BigInt(7300), year: BigInt(2025) },
    { month: BigInt(8), revenue: BigInt(7300), year: BigInt(2025) },
    { month: BigInt(9), revenue: BigInt(5500), year: BigInt(2025) },
    { month: BigInt(10), revenue: BigInt(5500), year: BigInt(2025) },
    { month: BigInt(11), revenue: BigInt(5500), year: BigInt(2025) },
    { month: BigInt(12), revenue: BigInt(5500), year: BigInt(2025) },
    { month: BigInt(1), revenue: BigInt(5500), year: BigInt(2026) },
    { month: BigInt(2), revenue: BigInt(5500), year: BigInt(2026) },
  ],

  getOccupancyTrend: async () => [
    { year: BigInt(2025), month: BigInt(3), occupancyRate: 0.5 },
    { year: BigInt(2025), month: BigInt(4), occupancyRate: 0.5 },
    { year: BigInt(2025), month: BigInt(5), occupancyRate: 0.667 },
    { year: BigInt(2025), month: BigInt(6), occupancyRate: 0.667 },
    { year: BigInt(2025), month: BigInt(7), occupancyRate: 1.0 },
    { year: BigInt(2025), month: BigInt(8), occupancyRate: 1.0 },
    { year: BigInt(2025), month: BigInt(9), occupancyRate: 0.667 },
    { year: BigInt(2025), month: BigInt(10), occupancyRate: 0.667 },
    { year: BigInt(2025), month: BigInt(11), occupancyRate: 0.667 },
    { year: BigInt(2025), month: BigInt(12), occupancyRate: 0.667 },
    { year: BigInt(2026), month: BigInt(1), occupancyRate: 0.667 },
    { year: BigInt(2026), month: BigInt(2), occupancyRate: 0.667 },
  ],

  getProperty: async (_id) => ({
    id: BigInt(1),
    status: PropertyStatus.Occupied,
    name: "Maple Grove Apartments #12",
    address: "12 Maple Grove Dr, Austin, TX 78701",
    monthlyRent: BigInt(2400),
    tenantId: BigInt(1),
  }),

  getRevenueByProperty: async () => [
    { propertyId: BigInt(1), propertyName: "Maple Grove Apartments #12", revenue: BigInt(26400) },
    { propertyId: BigInt(2), propertyName: "Sunset Lofts #5", revenue: BigInt(34100) },
    { propertyId: BigInt(3), propertyName: "Riverside Studio #8", revenue: BigInt(10800) },
  ],

  getTenant: async (_id) => ({
    id: BigInt(1),
    active: true,
    name: "Sarah Mitchell",
    propertyId: BigInt(1),
    email: "sarah.mitchell@email.com",
    phone: "512-555-0101",
    moveInDate: BigInt(1737590400000000000),
  }),

  listPayments: async () => [
    {
      id: BigInt(1),
      status: PaymentStatus.Received,
      date: BigInt(1740787200000000000),
      propertyId: BigInt(1),
      tenantId: BigInt(1),
      amount: BigInt(2400),
    },
    {
      id: BigInt(2),
      status: PaymentStatus.Received,
      date: BigInt(1743465600000000000),
      propertyId: BigInt(1),
      tenantId: BigInt(1),
      amount: BigInt(2400),
    },
    {
      id: BigInt(13),
      status: PaymentStatus.Received,
      date: BigInt(1740787200000000000),
      propertyId: BigInt(2),
      tenantId: BigInt(2),
      amount: BigInt(3100),
    },
    {
      id: BigInt(23),
      status: PaymentStatus.Overdue,
      date: BigInt(1767225600000000000),
      propertyId: BigInt(2),
      tenantId: BigInt(2),
      amount: BigInt(3100),
    },
    {
      id: BigInt(25),
      status: PaymentStatus.Pending,
      date: BigInt(1769904000000000000),
      propertyId: BigInt(1),
      tenantId: BigInt(1),
      amount: BigInt(2400),
    },
  ],

  listPaymentsByProperty: async (_propertyId) => [],

  listPaymentsByTenant: async (_tenantId) => [],

  listProperties: async () => [
    {
      id: BigInt(1),
      status: PropertyStatus.Occupied,
      name: "Maple Grove Apartments #12",
      address: "12 Maple Grove Dr, Austin, TX 78701",
      monthlyRent: BigInt(2400),
      tenantId: BigInt(1),
    },
    {
      id: BigInt(2),
      status: PropertyStatus.Occupied,
      name: "Sunset Lofts #5",
      address: "5 Sunset Blvd, Austin, TX 78702",
      monthlyRent: BigInt(3100),
      tenantId: BigInt(2),
    },
    {
      id: BigInt(3),
      status: PropertyStatus.Vacant,
      name: "Riverside Studio #8",
      address: "8 Riverside Walk, Austin, TX 78703",
      monthlyRent: BigInt(1800),
    },
  ],

  listTenants: async () => [
    {
      id: BigInt(1),
      active: true,
      name: "Sarah Mitchell",
      propertyId: BigInt(1),
      email: "sarah.mitchell@email.com",
      phone: "512-555-0101",
      moveInDate: BigInt(1737590400000000000),
    },
    {
      id: BigInt(2),
      active: true,
      name: "James Okafor",
      propertyId: BigInt(2),
      email: "james.okafor@email.com",
      phone: "512-555-0202",
      moveInDate: BigInt(1706054400000000000),
    },
    {
      id: BigInt(3),
      active: true,
      name: "Emily Chen",
      propertyId: BigInt(2),
      email: "emily.chen@email.com",
      phone: "512-555-0303",
      moveInDate: BigInt(1737590400000000000),
    },
    {
      id: BigInt(4),
      active: false,
      name: "Marcus Rivera",
      propertyId: BigInt(3),
      email: "marcus.rivera@email.com",
      phone: "512-555-0404",
      moveInDate: BigInt(1706054400000000000),
    },
  ],

  updatePaymentStatus: async (_id, status) => ({
    id: BigInt(1),
    status,
    date: BigInt(1740787200000000000),
    propertyId: BigInt(1),
    tenantId: BigInt(1),
    amount: BigInt(2400),
  }),

  updateProperty: async (input) => ({
    id: input.id,
    status: input.status,
    name: input.name,
    address: input.address,
    monthlyRent: input.monthlyRent,
    tenantId: input.tenantId,
  }),

  updateTenant: async (input) => ({
    id: input.id,
    active: true,
    name: input.name,
    propertyId: input.propertyId,
    email: input.email,
    phone: input.phone,
    moveInDate: input.moveInDate,
  }),

  getUserSettings: async () => ({ currency: "USD", language: "en" }),

  updateUserSettings: async (_settings) => undefined,

  // Admin methods
  isAdmin: async () => true,
  initAdmins: async () => ({ __kind__: "ok" as const, ok: null }),
  listAdmins: async () => ({ __kind__: "ok" as const, ok: [] }),
  addAdmin: async (_p) => ({ __kind__: "ok" as const, ok: null }),
  removeAdmin: async (_p) => ({ __kind__: "ok" as const, ok: null }),

  // Investment methods
  addInvestment: async (input) => ({
    __kind__: "ok" as const,
    ok: {
      id: BigInt(1),
      name: input.name,
      description: input.description,
      expectedReturnPercent: input.expectedReturnPercent,
      timelineMonths: input.timelineMonths,
      minimumInvestment: input.minimumInvestment,
      riskLevel: input.riskLevel,
      createdAt: BigInt(Date.now() * 1_000_000),
    },
  }),

  getInvestment: async (_id) => ({
    id: BigInt(1),
    name: "Victorium Realty Fund I",
    description: "A diversified real estate fund targeting premium residential properties in growth markets.",
    expectedReturnPercent: 12.5,
    timelineMonths: BigInt(24),
    minimumInvestment: 25000,
    riskLevel: RiskLevel.Medium,
    createdAt: BigInt(1706054400000000000),
  }),

  listInvestments: async () => [
    {
      id: BigInt(1),
      name: "Victorium Realty Fund I",
      description: "A diversified real estate fund targeting premium residential properties in growth markets.",
      expectedReturnPercent: 12.5,
      timelineMonths: BigInt(24),
      minimumInvestment: 25000,
      riskLevel: RiskLevel.Medium,
      createdAt: BigInt(1706054400000000000),
    },
    {
      id: BigInt(2),
      name: "Victorium Growth Equity",
      description: "High-growth equity fund focused on technology and infrastructure sectors.",
      expectedReturnPercent: 18.0,
      timelineMonths: BigInt(36),
      minimumInvestment: 50000,
      riskLevel: RiskLevel.High,
      createdAt: BigInt(1709132800000000000),
    },
    {
      id: BigInt(3),
      name: "Victorium Stable Income",
      description: "Conservative fixed-income vehicle backed by long-term commercial leases.",
      expectedReturnPercent: 7.5,
      timelineMonths: BigInt(12),
      minimumInvestment: 10000,
      riskLevel: RiskLevel.Low,
      createdAt: BigInt(1711814400000000000),
    },
  ],

  removeInvestment: async (_id) => ({ __kind__: "ok" as const, ok: true }),

  updateInvestment: async (id, input) => ({
    __kind__: "ok" as const,
    ok: {
      id,
      name: input.name ?? "Updated Project",
      description: input.description ?? "",
      expectedReturnPercent: input.expectedReturnPercent ?? 10,
      timelineMonths: input.timelineMonths ?? BigInt(12),
      minimumInvestment: input.minimumInvestment ?? 10000,
      riskLevel: input.riskLevel ?? RiskLevel.Medium,
      createdAt: BigInt(1706054400000000000),
    },
  }),

  // ── Investment OS methods ────────────────────────────────────────────────────

  getPortfolioMetrics: async () => ({
    totalPortfolioValue: 4_850_000,
    totalEquity: 2_100_000,
    totalDebt: 2_750_000,
    netAssetValue: 2_100_000,
    ytdNetIncome: 312_000,
    monthlyNetCashFlow: 26_000,
    averagePortfolioYield: 8.4,
    currencyAllocation: { usd: 45, eur: 35, isk: 20 },
  }),

  getPerformanceMetrics: async () => ({
    netYield: 6.8,
    grossYield: 9.2,
    cashOnCashReturn: 7.4,
    portfolioIRR: 13.3,
    equityMultiple: 1.52,
    ltv: 56.7,
    dscr: 2.56,
    appreciationSinceAcquisition: 18.5,
    equityCreated: 380_000,
  }),

  getInvestorCapital: async () => ({
    totalCapitalInvested: 1_200_000,
    capitalReturned: 320_000,
    currentEquity: 880_000,
    ownershipPercentage: 41.9,
    preferredReturnAccrued: 72_000,
    distributionsPaid: 320_000,
    distributionsPending: 48_000,
    nextDistributionDate: "2026-06-30",
    projectedAnnualPayout: 96_000,
  }),

  listPipelineProjects: async () => [
    {
      id: BigInt(1),
      name: "Reykjavik Residential Tower",
      location: "Reykjavik, Iceland",
      stage: PipelineStage.UnderConstruction,
      expectedCompletion: "Q4 2026",
      expectedROI: 16.4,
      capitalRequired: 2_200_000,
      currentProgress: BigInt(62),
      description: "Mixed-use residential development in central Reykjavik with 24 premium units.",
    },
    {
      id: BigInt(2),
      name: "Panama City Office Park",
      location: "Panama City, Panama",
      stage: PipelineStage.Stabilized,
      expectedCompletion: "Completed",
      expectedROI: 9.8,
      capitalRequired: 1_400_000,
      currentProgress: BigInt(100),
      description: "Class-A office park fully stabilized with long-term corporate tenants.",
    },
    {
      id: BigInt(3),
      name: "Madeira Luxury Villas",
      location: "Funchal, Madeira",
      stage: PipelineStage.ActiveRenovation,
      expectedCompletion: "Q2 2026",
      expectedROI: 21.2,
      capitalRequired: 950_000,
      currentProgress: BigInt(38),
      description: "Boutique luxury villa conversion with short-term rental strategy.",
    },
    {
      id: BigInt(4),
      name: "Lisbon Heritage Block",
      location: "Lisbon, Portugal",
      stage: PipelineStage.UnderAcquisition,
      expectedCompletion: "Q3 2027",
      expectedROI: 14.5,
      capitalRequired: 3_600_000,
      currentProgress: BigInt(15),
      description: "Historic building acquisition in Alfama district for boutique hotel conversion.",
    },
  ],

  listDistributions: async () => [
    {
      id: BigInt(1),
      date: "2025-12-31",
      amount: 80_000,
      status: DistributionStatus.Paid,
      description: "Q4 2025 Distribution",
    },
    {
      id: BigInt(2),
      date: "2025-09-30",
      amount: 80_000,
      status: DistributionStatus.Paid,
      description: "Q3 2025 Distribution",
    },
    {
      id: BigInt(3),
      date: "2025-06-30",
      amount: 80_000,
      status: DistributionStatus.Paid,
      description: "Q2 2025 Distribution",
    },
    {
      id: BigInt(4),
      date: "2025-03-31",
      amount: 80_000,
      status: DistributionStatus.Paid,
      description: "Q1 2025 Distribution",
    },
    {
      id: BigInt(5),
      date: "2026-03-31",
      amount: 48_000,
      status: DistributionStatus.Pending,
      description: "Q1 2026 Distribution",
    },
    {
      id: BigInt(6),
      date: "2026-06-30",
      amount: 48_000,
      status: DistributionStatus.Scheduled,
      description: "Q2 2026 Distribution",
    },
  ],

  getGeographicExposure: async () => [
    {
      country: "Iceland",
      portfolioValuePercent: 42,
      income: 1_560_000,
      equity: 880_000,
      currency: "ISK",
    },
    {
      country: "Panama",
      portfolioValuePercent: 31,
      income: 1_150_000,
      equity: 650_000,
      currency: "USD",
    },
    {
      country: "Portugal",
      portfolioValuePercent: 27,
      income: 980_000,
      equity: 570_000,
      currency: "EUR",
    },
  ],

  getFounderUpdate: async () => ({
    date: "April 2026",
    title: "Q1 2026 Portfolio Update",
    body: "We closed a strong first quarter with all assets performing at or above underwriting targets. The Iceland tower is 62% complete and on track for Q4 delivery. Our Portugal acquisition pipeline is progressing well, with the Lisbon Heritage Block now in final due diligence.",
    marketCommentary: "European real estate fundamentals remain solid despite elevated financing costs. We continue to see compelling risk-adjusted opportunities in our core markets — Iceland, Panama, and Madeira — where supply constraints support sustained value appreciation.",
    projectNote: "The Madeira Luxury Villas renovation is progressing through Phase 2. Interior fit-out begins in May, and we expect the first short-term rental bookings by summer 2026.",
    hasVideo: false,
  }),

  getSiteContent: async () => ({
    heroHeadline: "VICTORIUM CAPITAL",
    heroSubtext: "Institutional Investment Operating System",
    founderTitle: "Q1 2026 Portfolio Update",
    founderBody: "Our portfolio continues to show strong performance across all key markets.",
    founderMarketCommentary: "Markets remain resilient with strong institutional demand.",
    founderProjectNote: "All projects are on track for their respective milestones.",
    founderDate: "April 2026",
    founderHasVideo: false,
    aboutTitle: "About Victorium Capital",
    aboutSubtext: "A premium real estate investment operating system.",
  }),

  updateSiteContent: async (_input: SiteContentInput) => true,
};
