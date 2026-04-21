import Types "../types/siteContent";

module {
  public type State = {
    var content : Types.SiteContent;
  };

  let defaults : Types.SiteContent = {
    heroHeadline = "Institutional Real Estate Investment";
    heroSubtext = "Victorium Capital offers access to premium international real estate assets with institutional-grade returns and full transparency.";
    founderTitle = "Q1 2026 Founder Update — Momentum Building Across All Markets";
    founderBody = "Dear Investors,\n\nI'm pleased to report that Q1 2026 has been one of the strongest quarters yet for Victorium Capital. Our portfolio occupancy has remained above 94% across all stabilized assets, and our development projects are tracking ahead of schedule.\n\nThe Reykjavik Harbour Residences project has crossed the 60% completion milestone and is generating strong pre-sale interest. Meanwhile, the Madeira Boutique Hotel renovation is in its final phase — we expect to complete by end of Q1 and begin commercial operations in May.\n\nOur Panama assets continue to be the anchor of our cash-flow base, delivering consistent returns above projections. We are in advanced discussions for a strategic acquisition in Lisbon that would significantly expand our Southern European footprint.\n\nThank you for your continued trust and partnership.\n\n— Dawid, Founder & Managing Partner";
    founderMarketCommentary = "European real estate markets are showing resilience despite macroeconomic headwinds. Iceland's housing market continues to benefit from supply constraints and strong domestic demand. Panama remains one of the most attractive USD-based investment destinations in Latin America, with stable fundamentals and growing institutional interest. Portugal's golden visa program continues to drive premium property demand in Madeira and Lisbon.";
    founderProjectNote = "The Madeira Boutique Hotel is our flagship value-add project this year. We expect to achieve a 22% IRR on this asset upon stabilization. The Reykjavik project remains on track for Q3 2026 completion — presales have exceeded 40% of total units.";
    founderHasVideo = false;
    founderDate = "2026-04-01";
    aboutTitle = "Victorium Capital Investment Operating System";
    aboutSubtext = "A premium platform for managing and monitoring international real estate investments across Iceland, Panama, and Portugal.";
  };

  public func newState() : State {
    { var content = defaults };
  };

  public func getContent(state : State) : Types.SiteContent {
    state.content;
  };

  public func updateContent(state : State, input : Types.SiteContentInput) {
    let current = state.content;
    state.content := {
      heroHeadline = switch (input.heroHeadline) { case (?v) v; case null current.heroHeadline };
      heroSubtext = switch (input.heroSubtext) { case (?v) v; case null current.heroSubtext };
      founderTitle = switch (input.founderTitle) { case (?v) v; case null current.founderTitle };
      founderBody = switch (input.founderBody) { case (?v) v; case null current.founderBody };
      founderMarketCommentary = switch (input.founderMarketCommentary) { case (?v) v; case null current.founderMarketCommentary };
      founderProjectNote = switch (input.founderProjectNote) { case (?v) v; case null current.founderProjectNote };
      founderHasVideo = switch (input.founderHasVideo) { case (?v) v; case null current.founderHasVideo };
      founderDate = switch (input.founderDate) { case (?v) v; case null current.founderDate };
      aboutTitle = switch (input.aboutTitle) { case (?v) v; case null current.aboutTitle };
      aboutSubtext = switch (input.aboutSubtext) { case (?v) v; case null current.aboutSubtext };
    };
  };
};
