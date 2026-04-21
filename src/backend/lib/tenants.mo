import List "mo:core/List";
import Types "../types/tenants";

module {
  public type State = {
    tenants : List.List<Types.Tenant>;
    var nextId : Nat;
  };

  public func newState() : State {
    { tenants = List.empty<Types.Tenant>(); var nextId = 1 };
  };

  public func addTenant(state : State, input : Types.AddTenantInput) : Types.Tenant {
    let id = state.nextId;
    state.nextId += 1;
    let tenant : Types.Tenant = {
      id;
      name = input.name;
      email = input.email;
      phone = input.phone;
      propertyId = input.propertyId;
      moveInDate = input.moveInDate;
      active = true;
    };
    state.tenants.add(tenant);
    tenant;
  };

  public func getTenant(state : State, id : Types.TenantId) : ?Types.Tenant {
    state.tenants.find(func(t) { t.id == id });
  };

  public func listTenants(state : State) : [Types.Tenant] {
    state.tenants.toArray();
  };

  public func updateTenant(state : State, input : Types.UpdateTenantInput) : ?Types.Tenant {
    var found : ?Types.Tenant = null;
    state.tenants.mapInPlace(func(t) {
      if (t.id == input.id) {
        let updated : Types.Tenant = {
          id = t.id;
          name = input.name;
          email = input.email;
          phone = input.phone;
          propertyId = input.propertyId;
          moveInDate = input.moveInDate;
          active = t.active;
        };
        found := ?updated;
        updated;
      } else { t };
    });
    found;
  };

  public func deactivateTenant(state : State, id : Types.TenantId) : ?Types.Tenant {
    var found : ?Types.Tenant = null;
    state.tenants.mapInPlace(func(t) {
      if (t.id == id) {
        let updated : Types.Tenant = { t with active = false };
        found := ?updated;
        updated;
      } else { t };
    });
    found;
  };
};
