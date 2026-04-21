import Common "common";

module {
  public type PropertyId = Common.PropertyId;

  public type BusinessMetrics = {
    monthlyRevenue : Nat;
    ytdRevenue : Nat;
    occupancyRate : Float;
    outstandingReceivables : Nat;
    overduePayments : [OverduePayment];
  };

  public type OverduePayment = {
    paymentId : Nat;
    tenantId : Nat;
    propertyId : PropertyId;
    amount : Nat;
    date : Int;
  };

  public type PropertyRevenue = {
    propertyId : PropertyId;
    propertyName : Text;
    revenue : Nat;
  };

  public type MonthlyRevenueTrend = {
    year : Int;
    month : Nat;
    revenue : Nat;
  };

  public type MonthlyOccupancyTrend = {
    year : Int;
    month : Nat;
    occupancyRate : Float;
  };
};
