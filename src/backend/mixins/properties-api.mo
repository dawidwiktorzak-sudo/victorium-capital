import PropertyLib "../lib/properties";
import PropertyTypes "../types/properties";

mixin (state : PropertyLib.State) {
  public func addProperty(input : PropertyTypes.AddPropertyInput) : async PropertyTypes.Property {
    PropertyLib.addProperty(state, input);
  };

  public query func getProperty(id : PropertyTypes.PropertyId) : async ?PropertyTypes.Property {
    PropertyLib.getProperty(state, id);
  };

  public query func listProperties() : async [PropertyTypes.Property] {
    PropertyLib.listProperties(state);
  };

  public func updateProperty(input : PropertyTypes.UpdatePropertyInput) : async ?PropertyTypes.Property {
    PropertyLib.updateProperty(state, input);
  };
};
