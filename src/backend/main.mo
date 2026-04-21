import PropertyLib "lib/properties";
import TenantLib "lib/tenants";
import PaymentLib "lib/payments";
import UserSettingsLib "lib/userSettings";
import InvestmentLib "lib/investments";
import AdminLib "lib/admins";
import PropertiesApi "mixins/properties-api";
import TenantsApi "mixins/tenants-api";
import PaymentsApi "mixins/payments-api";
import MetricsApi "mixins/metrics-api";
import UserSettingsApi "mixins/userSettings-api";
import InvestmentsApi "mixins/investments-api";
import AdminsApi "mixins/admins-api";
import PortfolioApi "mixins/portfolio-api";
import SiteContentLib "lib/siteContent";
import SiteContentApi "mixins/siteContent-api";

actor {
  let propertyState = PropertyLib.newState();
  let tenantState = TenantLib.newState();
  let paymentState = PaymentLib.newState();
  let settingsState = UserSettingsLib.newState();
  let investmentsState = InvestmentLib.newState();
  let adminsState = AdminLib.newState();
  let siteContentState = SiteContentLib.newState();

  // Seed sample data on first init (nextId == 1 means no data yet)
  do {
    if (propertyState.nextId == 1) {
      // --- Sample Properties ---
      let _ = PropertyLib.addProperty(propertyState, {
        name = "Maple Grove Apartments #12";
        address = "12 Maple Grove Dr, Austin, TX 78701";
        monthlyRent = 2_400;
      });
      let _ = PropertyLib.addProperty(propertyState, {
        name = "Sunset Lofts #5";
        address = "5 Sunset Blvd, Austin, TX 78702";
        monthlyRent = 3_100;
      });
      let _ = PropertyLib.addProperty(propertyState, {
        name = "Riverside Studio #8";
        address = "8 Riverside Walk, Austin, TX 78703";
        monthlyRent = 1_800;
      });

      // --- Sample Tenants ---
      let moveIn2025 : Int = 1_737_590_400_000_000_000;
      let moveIn2024 : Int = 1_706_054_400_000_000_000;

      let _ = TenantLib.addTenant(tenantState, {
        name = "Sarah Mitchell";
        email = "sarah.mitchell@email.com";
        phone = "512-555-0101";
        propertyId = 1;
        moveInDate = moveIn2025;
      });
      let _ = TenantLib.addTenant(tenantState, {
        name = "James Okafor";
        email = "james.okafor@email.com";
        phone = "512-555-0202";
        propertyId = 2;
        moveInDate = moveIn2024;
      });
      let _ = TenantLib.addTenant(tenantState, {
        name = "Emily Chen";
        email = "emily.chen@email.com";
        phone = "512-555-0303";
        propertyId = 2;
        moveInDate = moveIn2025;
      });
      // Inactive tenant (previously in property 3)
      let _ = TenantLib.addTenant(tenantState, {
        name = "Marcus Rivera";
        email = "marcus.rivera@email.com";
        phone = "512-555-0404";
        propertyId = 3;
        moveInDate = moveIn2024;
      });
      let _ = TenantLib.deactivateTenant(tenantState, 4);

      // Mark properties 1 and 2 as occupied
      let _ = PropertyLib.updateProperty(propertyState, {
        id = 1;
        name = "Maple Grove Apartments #12";
        address = "12 Maple Grove Dr, Austin, TX 78701";
        monthlyRent = 2_400;
        status = #Occupied;
        tenantId = ?1;
      });
      let _ = PropertyLib.updateProperty(propertyState, {
        id = 2;
        name = "Sunset Lofts #5";
        address = "5 Sunset Blvd, Austin, TX 78702";
        monthlyRent = 3_100;
        status = #Occupied;
        tenantId = ?2;
      });

      // --- 12 months of payment history (2025-03 through 2026-02) ---
      let monthTs : [Int] = [
        1_740_787_200_000_000_000, // 2025-03-01
        1_743_465_600_000_000_000, // 2025-04-01
        1_746_057_600_000_000_000, // 2025-05-01
        1_748_736_000_000_000_000, // 2025-06-01
        1_751_328_000_000_000_000, // 2025-07-01
        1_754_006_400_000_000_000, // 2025-08-01
        1_756_684_800_000_000_000, // 2025-09-01
        1_759_276_800_000_000_000, // 2025-10-01
        1_761_955_200_000_000_000, // 2025-11-01
        1_764_547_200_000_000_000, // 2025-12-01
        1_767_225_600_000_000_000, // 2026-01-01
        1_769_904_000_000_000_000, // 2026-02-01
      ];

      // Property 1 / Tenant 1: 11 received + 1 pending
      for ((idx, ts) in monthTs.enumerate()) {
        let st : { #Received; #Pending; #Overdue } = if (idx < 11) #Received else #Pending;
        let _ = PaymentLib.addPayment(paymentState, {
          tenantId = 1; propertyId = 1; amount = 240_000; date = ts; status = st;
        });
      };

      // Property 2 / Tenant 2: 10 received + 1 overdue + 1 pending
      for ((idx, ts) in monthTs.enumerate()) {
        let st : { #Received; #Pending; #Overdue } = if (idx < 10) #Received else if (idx == 10) #Overdue else #Pending;
        let _ = PaymentLib.addPayment(paymentState, {
          tenantId = 2; propertyId = 2; amount = 310_000; date = ts; status = st;
        });
      };

      // Property 3 / Tenant 4 (inactive): 6 months received
      for ((idx, ts) in monthTs.enumerate()) {
        if (idx < 6) {
          let _ = PaymentLib.addPayment(paymentState, {
            tenantId = 4; propertyId = 3; amount = 180_000; date = ts; status = #Received;
          });
        };
      };

      // --- Sample Investment Projects ---
      let t0 : Int = 1_744_588_800_000_000_000; // 2025-04-14 ~now
      let _ = InvestmentLib.add(investmentsState, {
        name = "Warsaw Tech Hub";
        description = "Real estate development fund focused on premium office and mixed-use spaces in Warsaw's rapidly growing tech district. Targets institutional-grade tenants with long-term leases.";
        expectedReturnPercent = 15.0;
        timelineMonths = 36;
        minimumInvestment = 10_000.0;
        riskLevel = #Medium;
      }, t0);
      let _ = InvestmentLib.add(investmentsState, {
        name = "Baltic Infrastructure Bond";
        description = "Infrastructure project financing critical logistics and transportation assets across the Baltic region. Backed by government-guaranteed revenue streams and long-term concession agreements.";
        expectedReturnPercent = 8.0;
        timelineMonths = 60;
        minimumInvestment = 5_000.0;
        riskLevel = #Low;
      }, t0);
      let _ = InvestmentLib.add(investmentsState, {
        name = "Central Europe Growth Fund";
        description = "Diversified equity fund targeting high-growth technology, consumer, and healthcare companies across Central and Eastern Europe. Active management with a focus on capital appreciation.";
        expectedReturnPercent = 22.0;
        timelineMonths = 24;
        minimumInvestment = 25_000.0;
        riskLevel = #High;
      }, t0);
      let _ = InvestmentLib.add(investmentsState, {
        name = "Green Energy Poland";
        description = "Renewable energy project developing and operating a portfolio of solar and wind assets across Poland, capitalizing on EU green energy transition incentives and stable feed-in tariff contracts.";
        expectedReturnPercent = 12.0;
        timelineMonths = 48;
        minimumInvestment = 15_000.0;
        riskLevel = #Medium;
      }, t0);
    };
  };

  include PropertiesApi(propertyState);
  include TenantsApi(tenantState);
  include PaymentsApi(paymentState);
  include MetricsApi(propertyState, paymentState);
  include UserSettingsApi(settingsState);
  include InvestmentsApi(investmentsState, adminsState);
  include AdminsApi(adminsState);
  include PortfolioApi(siteContentState);
  include SiteContentApi(siteContentState, adminsState);
};
