module {
  public type CurrencyAllocation = {
    usd : Float;
    eur : Float;
    isk : Float;
  };

  public type PortfolioMetrics = {
    totalPortfolioValue : Float;
    totalEquity : Float;
    totalDebt : Float;
    netAssetValue : Float;
    ytdNetIncome : Float;
    monthlyNetCashFlow : Float;
    averagePortfolioYield : Float;
    currencyAllocation : CurrencyAllocation;
  };

  public type PerformanceMetrics = {
    netYield : Float;
    grossYield : Float;
    cashOnCashReturn : Float;
    portfolioIRR : Float;
    equityMultiple : Float;
    ltv : Float;
    dscr : Float;
    appreciationSinceAcquisition : Float;
    equityCreated : Float;
  };

  public type InvestorCapital = {
    totalCapitalInvested : Float;
    capitalReturned : Float;
    currentEquity : Float;
    ownershipPercentage : Float;
    preferredReturnAccrued : Float;
    distributionsPaid : Float;
    distributionsPending : Float;
    nextDistributionDate : Text;
    projectedAnnualPayout : Float;
  };

  public type PipelineStage = {
    #UnderAcquisition;
    #ActiveRenovation;
    #UnderConstruction;
    #Stabilized;
    #ExitCandidate;
    #PlannedPipeline;
  };

  public type PipelineProject = {
    id : Nat;
    name : Text;
    location : Text;
    stage : PipelineStage;
    expectedCompletion : Text;
    expectedROI : Float;
    capitalRequired : Float;
    currentProgress : Nat;
    description : Text;
  };

  public type DistributionStatus = {
    #Paid;
    #Pending;
    #Scheduled;
  };

  public type Distribution = {
    id : Nat;
    date : Text;
    amount : Float;
    status : DistributionStatus;
    description : Text;
  };

  public type GeographicExposure = {
    country : Text;
    portfolioValuePercent : Float;
    income : Float;
    equity : Float;
    currency : Text;
  };

  public type FounderUpdate = {
    date : Text;
    title : Text;
    body : Text;
    marketCommentary : Text;
    projectNote : Text;
    hasVideo : Bool;
  };
};
