import Common "common";

module {
  public type PaymentId = Common.PaymentId;
  public type TenantId = Common.TenantId;
  public type PropertyId = Common.PropertyId;
  public type Timestamp = Common.Timestamp;

  public type PaymentStatus = { #Received; #Pending; #Overdue };

  public type Payment = {
    id : PaymentId;
    tenantId : TenantId;
    propertyId : PropertyId;
    amount : Nat;
    date : Timestamp;
    status : PaymentStatus;
  };

  public type AddPaymentInput = {
    tenantId : TenantId;
    propertyId : PropertyId;
    amount : Nat;
    date : Timestamp;
    status : PaymentStatus;
  };
};
