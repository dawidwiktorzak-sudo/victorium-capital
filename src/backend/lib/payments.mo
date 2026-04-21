import List "mo:core/List";
import Types "../types/payments";

module {
  public type State = {
    payments : List.List<Types.Payment>;
    var nextId : Nat;
  };

  public func newState() : State {
    { payments = List.empty<Types.Payment>(); var nextId = 1 };
  };

  public func addPayment(state : State, input : Types.AddPaymentInput) : Types.Payment {
    let id = state.nextId;
    state.nextId += 1;
    let payment : Types.Payment = {
      id;
      tenantId = input.tenantId;
      propertyId = input.propertyId;
      amount = input.amount;
      date = input.date;
      status = input.status;
    };
    state.payments.add(payment);
    payment;
  };

  public func listPayments(state : State) : [Types.Payment] {
    state.payments.toArray();
  };

  public func listPaymentsByTenant(state : State, tenantId : Types.TenantId) : [Types.Payment] {
    state.payments.filter(func(p) { p.tenantId == tenantId }).toArray();
  };

  public func listPaymentsByProperty(state : State, propertyId : Types.PropertyId) : [Types.Payment] {
    state.payments.filter(func(p) { p.propertyId == propertyId }).toArray();
  };

  public func updatePaymentStatus(state : State, id : Types.PaymentId, status : Types.PaymentStatus) : ?Types.Payment {
    var found : ?Types.Payment = null;
    state.payments.mapInPlace(func(p) {
      if (p.id == id) {
        let updated : Types.Payment = { p with status };
        found := ?updated;
        updated;
      } else { p };
    });
    found;
  };
};
