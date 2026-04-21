import Common "common";

module {
  public type PropertyId = Common.PropertyId;
  public type TenantId = Common.TenantId;

  public type PropertyStatus = { #Occupied; #Vacant };

  public type Property = {
    id : PropertyId;
    name : Text;
    address : Text;
    monthlyRent : Nat;
    status : PropertyStatus;
    tenantId : ?TenantId;
  };

  public type AddPropertyInput = {
    name : Text;
    address : Text;
    monthlyRent : Nat;
  };

  public type UpdatePropertyInput = {
    id : PropertyId;
    name : Text;
    address : Text;
    monthlyRent : Nat;
    status : PropertyStatus;
    tenantId : ?TenantId;
  };
};
