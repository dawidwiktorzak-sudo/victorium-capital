import List "mo:core/List";
import Types "../types/properties";

module {
  public type State = {
    properties : List.List<Types.Property>;
    var nextId : Nat;
  };

  public func newState() : State {
    { properties = List.empty<Types.Property>(); var nextId = 1 };
  };

  public func addProperty(state : State, input : Types.AddPropertyInput) : Types.Property {
    let id = state.nextId;
    state.nextId += 1;
    let property : Types.Property = {
      id;
      name = input.name;
      address = input.address;
      monthlyRent = input.monthlyRent;
      status = #Vacant;
      tenantId = null;
    };
    state.properties.add(property);
    property;
  };

  public func getProperty(state : State, id : Types.PropertyId) : ?Types.Property {
    state.properties.find(func(p) { p.id == id });
  };

  public func listProperties(state : State) : [Types.Property] {
    state.properties.toArray();
  };

  public func updateProperty(state : State, input : Types.UpdatePropertyInput) : ?Types.Property {
    var found : ?Types.Property = null;
    state.properties.mapInPlace(func(p) {
      if (p.id == input.id) {
        let updated : Types.Property = {
          id = p.id;
          name = input.name;
          address = input.address;
          monthlyRent = input.monthlyRent;
          status = input.status;
          tenantId = input.tenantId;
        };
        found := ?updated;
        updated;
      } else { p };
    });
    found;
  };
};
