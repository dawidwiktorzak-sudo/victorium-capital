import TenantLib "../lib/tenants";
import TenantTypes "../types/tenants";

mixin (state : TenantLib.State) {
  public func addTenant(input : TenantTypes.AddTenantInput) : async TenantTypes.Tenant {
    TenantLib.addTenant(state, input);
  };

  public query func getTenant(id : TenantTypes.TenantId) : async ?TenantTypes.Tenant {
    TenantLib.getTenant(state, id);
  };

  public query func listTenants() : async [TenantTypes.Tenant] {
    TenantLib.listTenants(state);
  };

  public func updateTenant(input : TenantTypes.UpdateTenantInput) : async ?TenantTypes.Tenant {
    TenantLib.updateTenant(state, input);
  };

  public func deactivateTenant(id : TenantTypes.TenantId) : async ?TenantTypes.Tenant {
    TenantLib.deactivateTenant(state, id);
  };
};
