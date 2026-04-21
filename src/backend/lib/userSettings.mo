import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Types "../types/locale";

module {
  public type State = {
    settings : Map.Map<Principal, Types.UserSettings>;
  };

  public func newState() : State {
    { settings = Map.empty<Principal, Types.UserSettings>() };
  };

  public func getSettings(state : State, caller : Principal) : ?Types.UserSettings {
    state.settings.get(caller);
  };

  public func putSettings(state : State, caller : Principal, s : Types.UserSettings) {
    state.settings.add(caller, s);
  };
};
