import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import MetricsTypes "../types/metrics";
import PaymentTypes "../types/payments";
import PropertyTypes "../types/properties";

module {
  // Nanoseconds per day
  let NS_PER_DAY : Int = 86_400_000_000_000;

  // Convert nanosecond timestamp to (year, month) using a Gregorian calendar algorithm
  func timestampToYearMonth(ts : Int) : (Int, Nat) {
    let days : Int = ts / NS_PER_DAY;
    let z : Int = days + 719_468;
    let era : Int = (if (z >= 0) z else z - 146_096) / 146_097;
    let doe : Int = z - era * 146_097;
    let yoe : Int = (doe - doe / 1460 + doe / 36524 - doe / 146_096) / 365;
    let y : Int = yoe + era * 400;
    let doy : Int = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp : Int = (5 * doy + 2) / 153;
    let m : Nat = if (mp < 10) { Int.abs(mp + 3) } else { Int.abs(mp - 9) };
    let year : Int = if (m <= 2) y + 1 else y;
    (year, m);
  };

  // Build text key from year and month for map keying
  func ymKey(y : Int, m : Nat) : Text {
    y.toText() # "-" # m.toText();
  };

  public func getMetrics(
    properties : List.List<PropertyTypes.Property>,
    payments : List.List<PaymentTypes.Payment>,
  ) : MetricsTypes.BusinessMetrics {
    let now = Time.now();
    let (currentYear, currentMonth) = timestampToYearMonth(now);

    var monthlyRevenue : Nat = 0;
    var ytdRevenue : Nat = 0;
    var outstandingReceivables : Nat = 0;
    let overdueList = List.empty<MetricsTypes.OverduePayment>();

    payments.forEach(func(p) {
      switch (p.status) {
        case (#Received) {
          let (py, pm) = timestampToYearMonth(p.date);
          if (py == currentYear and pm == currentMonth) {
            monthlyRevenue += p.amount;
          };
          if (py == currentYear) {
            ytdRevenue += p.amount;
          };
        };
        case (#Pending) {
          outstandingReceivables += p.amount;
        };
        case (#Overdue) {
          outstandingReceivables += p.amount;
          overdueList.add({
            paymentId = p.id;
            tenantId = p.tenantId;
            propertyId = p.propertyId;
            amount = p.amount;
            date = p.date;
          });
        };
      };
    });

    let totalProps = properties.size();
    var occupiedCount : Nat = 0;
    properties.forEach(func(prop) {
      switch (prop.status) {
        case (#Occupied) { occupiedCount += 1 };
        case (#Vacant) {};
      };
    });
    let occupancyRate : Float = if (totalProps == 0) {
      0.0;
    } else {
      occupiedCount.toInt().toFloat() / totalProps.toInt().toFloat();
    };

    {
      monthlyRevenue;
      ytdRevenue;
      occupancyRate;
      outstandingReceivables;
      overduePayments = overdueList.toArray();
    };
  };

  public func getRevenueByProperty(
    properties : List.List<PropertyTypes.Property>,
    payments : List.List<PaymentTypes.Payment>,
  ) : [MetricsTypes.PropertyRevenue] {
    let revenueMap = Map.empty<Nat, Nat>();
    payments.forEach(func(p) {
      switch (p.status) {
        case (#Received) {
          let current = switch (revenueMap.get(p.propertyId)) {
            case (?v) v;
            case null 0;
          };
          revenueMap.add(p.propertyId, current + p.amount);
        };
        case (_) {};
      };
    });

    properties.map<PropertyTypes.Property, MetricsTypes.PropertyRevenue>(func(prop) {
      let revenue = switch (revenueMap.get(prop.id)) {
        case (?v) v;
        case null 0;
      };
      { propertyId = prop.id; propertyName = prop.name; revenue };
    }).toArray();
  };

  public func getOccupancyTrend(
    properties : List.List<PropertyTypes.Property>,
  ) : [MetricsTypes.MonthlyOccupancyTrend] {
    let now = Time.now();
    let (currentYear, currentMonth) = timestampToYearMonth(now);

    let totalProps = properties.size();
    var occupiedCount : Nat = 0;
    properties.forEach(func(prop) {
      switch (prop.status) {
        case (#Occupied) { occupiedCount += 1 };
        case (#Vacant) {};
      };
    });

    let rate : Float = if (totalProps == 0) {
      0.0;
    } else {
      occupiedCount.toInt().toFloat() / totalProps.toInt().toFloat() * 100.0;
    };

    Array.tabulate(12, func(i) {
      let offset : Int = 11 - i;
      let totalMonths : Int = currentYear * 12 + currentMonth.toInt() - 1 - offset;
      let y : Int = totalMonths / 12;
      let m : Nat = Int.abs(totalMonths % 12) + 1;
      { year = y; month = m; occupancyRate = rate } : MetricsTypes.MonthlyOccupancyTrend;
    });
  };

  public func getMonthlyRevenueTrend(
    payments : List.List<PaymentTypes.Payment>,
  ) : [MetricsTypes.MonthlyRevenueTrend] {
    let now = Time.now();
    let (currentYear, currentMonth) = timestampToYearMonth(now);

    // Compute last 12 months as (year, month) pairs, oldest first
    let months = Array.tabulate(12, func(i) {
      let offset : Int = 11 - i;
      let totalMonths : Int = currentYear * 12 + currentMonth.toInt() - 1 - offset;
      let y : Int = totalMonths / 12;
      let m : Nat = Int.abs(totalMonths % 12) + 1;
      (y, m);
    });

    let trendMap = Map.empty<Text, Nat>();
    payments.forEach(func(p) {
      switch (p.status) {
        case (#Received) {
          let (py, pm) = timestampToYearMonth(p.date);
          let key = ymKey(py, pm);
          let current = switch (trendMap.get(key)) {
            case (?v) v;
            case null 0;
          };
          trendMap.add(key, current + p.amount);
        };
        case (_) {};
      };
    });

    months.map<(Int, Nat), MetricsTypes.MonthlyRevenueTrend>(func(ym) {
      let (y, m) = ym;
      let key = ymKey(y, m);
      let revenue = switch (trendMap.get(key)) {
        case (?v) v;
        case null 0;
      };
      { year = y; month = m; revenue };
    });
  };
};
