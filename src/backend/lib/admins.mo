import Set "mo:core/Set";
import Principal "mo:core/Principal";

module {
  public type State = {
    admins : Set.Set<Principal>;
    var initialized : Bool;
  };

  public func newState() : State {
    { admins = Set.empty<Principal>(); var initialized = false };
  };

  /// Bootstrap the first admin. Succeeds only once (before initialization).
  public func init(state : State, caller : Principal) : { #ok : (); #err : Text } {
    if (state.initialized) return #err("Already initialized");
    if (caller.isAnonymous()) return #err("Anonymous caller not allowed");
    state.admins.add(caller);
    state.initialized := true;
    #ok(());
  };

  public func isAdmin(state : State, caller : Principal) : Bool {
    state.admins.contains(caller);
  };

  public func list(state : State) : [Principal] {
    state.admins.toArray();
  };

  public func add(state : State, caller : Principal, principal : Principal) : { #ok : (); #err : Text } {
    if (not isAdmin(state, caller)) return #err("Unauthorized: caller is not an admin");
    if (principal.isAnonymous()) return #err("Cannot add anonymous principal as admin");
    state.admins.add(principal);
    #ok(());
  };

  public func remove(state : State, caller : Principal, principal : Principal) : { #ok : (); #err : Text } {
    if (not isAdmin(state, caller)) return #err("Unauthorized: caller is not an admin");
    if (Principal.equal(caller, principal) and state.admins.size() == 1) {
      return #err("Cannot remove the last admin");
    };
    state.admins.remove(principal);
    #ok(());
  };
};
