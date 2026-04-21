import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/investments";

module {
  public type State = {
    projects : List.List<Types.Investment>;
    var nextId : Nat;
  };

  public func newState() : State {
    { projects = List.empty<Types.Investment>(); var nextId = 1 };
  };

  public func add(state : State, input : Types.AddInvestmentInput, createdAt : Types.Timestamp) : Types.Investment {
    let investment : Types.Investment = {
      id = state.nextId;
      name = input.name;
      description = input.description;
      expectedReturnPercent = input.expectedReturnPercent;
      timelineMonths = input.timelineMonths;
      minimumInvestment = input.minimumInvestment;
      riskLevel = input.riskLevel;
      createdAt = createdAt;
    };
    state.projects.add(investment);
    state.nextId += 1;
    investment;
  };

  public func get(state : State, id : Types.InvestmentId) : ?Types.Investment {
    state.projects.find(func(inv) { inv.id == id });
  };

  public func list(state : State) : [Types.Investment] {
    state.projects.toArray();
  };

  public func update(state : State, id : Types.InvestmentId, input : Types.UpdateInvestmentInput) : ?Types.Investment {
    var updated : ?Types.Investment = null;
    state.projects.mapInPlace(
      func(inv) {
        if (inv.id == id) {
          let newInv : Types.Investment = {
            inv with
            name = switch (input.name) { case (?n) n; case null inv.name };
            description = switch (input.description) { case (?d) d; case null inv.description };
            expectedReturnPercent = switch (input.expectedReturnPercent) { case (?r) r; case null inv.expectedReturnPercent };
            timelineMonths = switch (input.timelineMonths) { case (?t) t; case null inv.timelineMonths };
            minimumInvestment = switch (input.minimumInvestment) { case (?m) m; case null inv.minimumInvestment };
            riskLevel = switch (input.riskLevel) { case (?r) r; case null inv.riskLevel };
          };
          updated := ?newInv;
          newInv;
        } else {
          inv;
        };
      }
    );
    updated;
  };

  public func remove(state : State, id : Types.InvestmentId) : Bool {
    let sizeBefore = state.projects.size();
    let filtered = state.projects.filter(func(inv) { inv.id != id });
    state.projects.clear();
    state.projects.append(filtered);
    state.projects.size() < sizeBefore;
  };
};
