import AdminLib "../lib/admins";

mixin (state : AdminLib.State) {
  /// One-time setup: makes the caller the first admin.
  /// Fails if already initialized.
  public shared ({ caller }) func initAdmins() : async { #ok : (); #err : Text } {
    AdminLib.init(state, caller);
  };

  /// Returns true if the caller is an admin.
  public query ({ caller }) func isAdmin() : async Bool {
    AdminLib.isAdmin(state, caller);
  };

  /// Returns the full list of admin principals. Admin-only.
  public query ({ caller }) func listAdmins() : async { #ok : [Principal]; #err : Text } {
    if (not AdminLib.isAdmin(state, caller)) return #err("Unauthorized: caller is not an admin");
    #ok(AdminLib.list(state));
  };

  /// Grants admin access to a principal. Admin-only.
  public shared ({ caller }) func addAdmin(principal : Principal) : async { #ok : (); #err : Text } {
    AdminLib.add(state, caller, principal);
  };

  /// Revokes admin access from a principal. Admin-only.
  public shared ({ caller }) func removeAdmin(principal : Principal) : async { #ok : (); #err : Text } {
    AdminLib.remove(state, caller, principal);
  };
};
