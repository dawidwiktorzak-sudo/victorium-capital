import Common "common";

module {
  public type TenantId = Common.TenantId;
  public type PropertyId = Common.PropertyId;
  public type Timestamp = Common.Timestamp;

  public type Tenant = {
    id : TenantId;
    name : Text;
    email : Text;
    phone : Text;
    propertyId : PropertyId;
    moveInDate : Timestamp;
    active : Bool;
  };

  public type AddTenantInput = {
    name : Text;
    email : Text;
    phone : Text;
    propertyId : PropertyId;
    moveInDate : Timestamp;
  };

  public type UpdateTenantInput = {
    id : TenantId;
    name : Text;
    email : Text;
    phone : Text;
    propertyId : PropertyId;
    moveInDate : Timestamp;
  };
};
