import Time "mo:core/Time";
import InvestmentLib "../lib/investments";
import InvestmentTypes "../types/investments";
import AdminLib "../lib/admins";

mixin (state : InvestmentLib.State, adminState : AdminLib.State) {
  public query func listInvestments() : async [InvestmentTypes.Investment] {
    InvestmentLib.list(state);
  };

  public query func getInvestment(id : InvestmentTypes.InvestmentId) : async ?InvestmentTypes.Investment {
    InvestmentLib.get(state, id);
  };

  public shared ({ caller }) func addInvestment(input : InvestmentTypes.AddInvestmentInput) : async { #ok : InvestmentTypes.Investment; #err : Text } {
    if (not AdminLib.isAdmin(adminState, caller)) return #err("Unauthorized: admin access required");
    #ok(InvestmentLib.add(state, input, Time.now()));
  };

  public shared ({ caller }) func updateInvestment(id : InvestmentTypes.InvestmentId, input : InvestmentTypes.UpdateInvestmentInput) : async { #ok : ?InvestmentTypes.Investment; #err : Text } {
    if (not AdminLib.isAdmin(adminState, caller)) return #err("Unauthorized: admin access required");
    #ok(InvestmentLib.update(state, id, input));
  };

  public shared ({ caller }) func removeInvestment(id : InvestmentTypes.InvestmentId) : async { #ok : Bool; #err : Text } {
    if (not AdminLib.isAdmin(adminState, caller)) return #err("Unauthorized: admin access required");
    #ok(InvestmentLib.remove(state, id));
  };
};
