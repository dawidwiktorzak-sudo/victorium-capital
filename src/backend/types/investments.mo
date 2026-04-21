import Common "common";

module {
  public type InvestmentId = Nat;
  public type Timestamp = Common.Timestamp;

  public type RiskLevel = { #Low; #Medium; #High };

  public type Investment = {
    id : InvestmentId;
    name : Text;
    description : Text;
    expectedReturnPercent : Float;
    timelineMonths : Int;
    minimumInvestment : Float;
    riskLevel : RiskLevel;
    createdAt : Timestamp;
  };

  public type AddInvestmentInput = {
    name : Text;
    description : Text;
    expectedReturnPercent : Float;
    timelineMonths : Int;
    minimumInvestment : Float;
    riskLevel : RiskLevel;
  };

  public type UpdateInvestmentInput = {
    id : InvestmentId;
    name : ?Text;
    description : ?Text;
    expectedReturnPercent : ?Float;
    timelineMonths : ?Int;
    minimumInvestment : ?Float;
    riskLevel : ?RiskLevel;
  };
};
