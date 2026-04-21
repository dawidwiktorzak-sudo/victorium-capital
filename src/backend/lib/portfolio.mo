import Types "../types/portfolio";

module {
  public func getPortfolioMetrics() : Types.PortfolioMetrics {
    {
      totalPortfolioValue = 4_850_000.0;
      totalEquity = 2_210_000.0;
      totalDebt = 2_640_000.0;
      netAssetValue = 2_210_000.0;
      ytdNetIncome = 187_400.0;
      monthlyNetCashFlow = 18_200.0;
      averagePortfolioYield = 7.8;
      currencyAllocation = {
        usd = 38.0;
        eur = 35.0;
        isk = 27.0;
      };
    };
  };

  public func getPerformanceMetrics() : Types.PerformanceMetrics {
    {
      netYield = 7.8;
      grossYield = 10.2;
      cashOnCashReturn = 9.4;
      portfolioIRR = 16.3;
      equityMultiple = 1.82;
      ltv = 54.4;
      dscr = 1.65;
      appreciationSinceAcquisition = 22.1;
      equityCreated = 398_000.0;
    };
  };

  public func getInvestorCapital() : Types.InvestorCapital {
    {
      totalCapitalInvested = 1_800_000.0;
      capitalReturned = 240_000.0;
      currentEquity = 2_210_000.0;
      ownershipPercentage = 100.0;
      preferredReturnAccrued = 144_000.0;
      distributionsPaid = 240_000.0;
      distributionsPending = 36_000.0;
      nextDistributionDate = "2026-05-01";
      projectedAnnualPayout = 168_000.0;
    };
  };

  public func listPipelineProjects() : [Types.PipelineProject] {
    [
      {
        id = 1;
        name = "Reykjavik Harbour Residences";
        location = "Reykjavik, Iceland";
        stage = #UnderConstruction;
        expectedCompletion = "Q3 2026";
        expectedROI = 19.5;
        capitalRequired = 1_200_000.0;
        currentProgress = 62;
        description = "Premium waterfront residential development in Reykjavik's emerging harbour district. 24 luxury units targeting high-net-worth local and international buyers.";
      },
      {
        id = 2;
        name = "Panama City Penthouse Tower";
        location = "Panama City, Panama";
        stage = #Stabilized;
        expectedCompletion = "Completed";
        expectedROI = 14.2;
        capitalRequired = 980_000.0;
        currentProgress = 100;
        description = "Stabilized income-producing residential tower in Panama City's financial district. 18 units fully leased to multinational corporate tenants.";
      },
      {
        id = 3;
        name = "Madeira Boutique Hotel";
        location = "Funchal, Madeira, Portugal";
        stage = #ActiveRenovation;
        expectedCompletion = "Q1 2026";
        expectedROI = 17.8;
        capitalRequired = 650_000.0;
        currentProgress = 78;
        description = "Historic 5-star boutique hotel conversion in Funchal's old town. Renovation of a 19th-century manor into a 22-room luxury property targeting premium tourism.";
      },
      {
        id = 4;
        name = "Akureyri Mixed-Use Complex";
        location = "Akureyri, Iceland";
        stage = #UnderAcquisition;
        expectedCompletion = "Q2 2027";
        expectedROI = 13.5;
        capitalRequired = 850_000.0;
        currentProgress = 15;
        description = "Mixed-use commercial and residential development in Iceland's second largest city. Ground floor retail with 16 residential units above. Strong local demand fundamentals.";
      },
      {
        id = 5;
        name = "Lisbon Tech Quarter Offices";
        location = "Lisbon, Portugal";
        stage = #ExitCandidate;
        expectedCompletion = "Q4 2025";
        expectedROI = 21.3;
        capitalRequired = 1_500_000.0;
        currentProgress = 100;
        description = "Premium grade-A office space in Lisbon's booming tech corridor. Fully leased to two Fortune 500 tenants. Positioned for strategic sale at peak valuation.";
      },
      {
        id = 6;
        name = "Colon Free Zone Logistics Hub";
        location = "Colon, Panama";
        stage = #PlannedPipeline;
        expectedCompletion = "Q3 2027";
        expectedROI = 16.0;
        capitalRequired = 2_200_000.0;
        currentProgress = 5;
        description = "Large-scale logistics and warehousing facility adjacent to the Colon Free Trade Zone. Long-term lease agreements pre-committed with two regional distribution operators.";
      },
    ];
  };

  public func listDistributions() : [Types.Distribution] {
    [
      {
        id = 1;
        date = "2025-01-15";
        amount = 42_000.0;
        status = #Paid;
        description = "Q4 2024 Distribution — Portfolio Cash Flow";
      },
      {
        id = 2;
        date = "2025-04-15";
        amount = 38_500.0;
        status = #Paid;
        description = "Q1 2025 Distribution — Rental Income & Asset Appreciation";
      },
      {
        id = 3;
        date = "2025-07-15";
        amount = 45_200.0;
        status = #Paid;
        description = "Q2 2025 Distribution — Mixed Portfolio Returns";
      },
      {
        id = 4;
        date = "2025-10-15";
        amount = 51_800.0;
        status = #Paid;
        description = "Q3 2025 Distribution — Strong Rental Season Performance";
      },
      {
        id = 5;
        date = "2026-01-15";
        amount = 62_500.0;
        status = #Paid;
        description = "Q4 2025 Distribution — Year-End Portfolio Summary";
      },
      {
        id = 6;
        date = "2026-04-15";
        amount = 36_000.0;
        status = #Pending;
        description = "Q1 2026 Distribution — Pending Processing";
      },
      {
        id = 7;
        date = "2026-07-15";
        amount = 44_000.0;
        status = #Scheduled;
        description = "Q2 2026 Distribution — Projected";
      },
      {
        id = 8;
        date = "2026-10-15";
        amount = 48_000.0;
        status = #Scheduled;
        description = "Q3 2026 Distribution — Projected";
      },
    ];
  };

  public func getGeographicExposure() : [Types.GeographicExposure] {
    [
      {
        country = "Iceland";
        portfolioValuePercent = 35.0;
        income = 78_400.0;
        equity = 773_500.0;
        currency = "ISK";
      },
      {
        country = "Panama";
        portfolioValuePercent = 38.0;
        income = 85_200.0;
        equity = 839_800.0;
        currency = "USD";
      },
      {
        country = "Portugal / Madeira";
        portfolioValuePercent = 27.0;
        income = 60_600.0;
        equity = 596_700.0;
        currency = "EUR";
      },
    ];
  };

  public func getFounderUpdate() : ?Types.FounderUpdate {
    ?{
      date = "2026-04-01";
      title = "Q1 2026 Founder Update — Momentum Building Across All Markets";
      body = "Dear Investors,\n\nI'm pleased to report that Q1 2026 has been one of the strongest quarters yet for Victorium Capital. Our portfolio occupancy has remained above 94% across all stabilized assets, and our development projects are tracking ahead of schedule.\n\nThe Reykjavik Harbour Residences project has crossed the 60% completion milestone and is generating strong pre-sale interest. Meanwhile, the Madeira Boutique Hotel renovation is in its final phase — we expect to complete by end of Q1 and begin commercial operations in May.\n\nOur Panama assets continue to be the anchor of our cash-flow base, delivering consistent returns above projections. We are in advanced discussions for a strategic acquisition in Lisbon that would significantly expand our Southern European footprint.\n\nThank you for your continued trust and partnership.\n\n— Dawid, Founder & Managing Partner";
      marketCommentary = "European real estate markets are showing resilience despite macroeconomic headwinds. Iceland's housing market continues to benefit from supply constraints and strong domestic demand. Panama remains one of the most attractive USD-based investment destinations in Latin America, with stable fundamentals and growing institutional interest. Portugal's golden visa program continues to drive premium property demand in Madeira and Lisbon.";
      projectNote = "The Madeira Boutique Hotel is our flagship value-add project this year. We expect to achieve a 22% IRR on this asset upon stabilization. The Reykjavik project remains on track for Q3 2026 completion — presales have exceeded 40% of total units.";
      hasVideo = false;
    };
  };
};
