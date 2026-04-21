import MetricsLib "../lib/metrics";
import MetricsTypes "../types/metrics";
import PaymentLib "../lib/payments";
import PropertyLib "../lib/properties";

mixin (propertyState : PropertyLib.State, paymentState : PaymentLib.State) {
  public query func getMetrics() : async MetricsTypes.BusinessMetrics {
    MetricsLib.getMetrics(propertyState.properties, paymentState.payments);
  };

  public query func getRevenueByProperty() : async [MetricsTypes.PropertyRevenue] {
    MetricsLib.getRevenueByProperty(propertyState.properties, paymentState.payments);
  };

  public query func getMonthlyRevenueTrend() : async [MetricsTypes.MonthlyRevenueTrend] {
    MetricsLib.getMonthlyRevenueTrend(paymentState.payments);
  };

  public query func getOccupancyTrend() : async [MetricsTypes.MonthlyOccupancyTrend] {
    MetricsLib.getOccupancyTrend(propertyState.properties);
  };
};
