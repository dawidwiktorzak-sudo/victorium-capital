import PaymentLib "../lib/payments";
import PaymentTypes "../types/payments";

mixin (state : PaymentLib.State) {
  public func addPayment(input : PaymentTypes.AddPaymentInput) : async PaymentTypes.Payment {
    PaymentLib.addPayment(state, input);
  };

  public query func listPayments() : async [PaymentTypes.Payment] {
    PaymentLib.listPayments(state);
  };

  public query func listPaymentsByTenant(tenantId : PaymentTypes.TenantId) : async [PaymentTypes.Payment] {
    PaymentLib.listPaymentsByTenant(state, tenantId);
  };

  public query func listPaymentsByProperty(propertyId : PaymentTypes.PropertyId) : async [PaymentTypes.Payment] {
    PaymentLib.listPaymentsByProperty(state, propertyId);
  };

  public func updatePaymentStatus(id : PaymentTypes.PaymentId, status : PaymentTypes.PaymentStatus) : async ?PaymentTypes.Payment {
    PaymentLib.updatePaymentStatus(state, id, status);
  };
};
