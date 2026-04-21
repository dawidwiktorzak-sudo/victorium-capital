import PortfolioLib "../lib/portfolio";
import PortfolioTypes "../types/portfolio";
import SiteContentLib "../lib/siteContent";

mixin (siteContentState : SiteContentLib.State) {
  public query func getPortfolioMetrics() : async PortfolioTypes.PortfolioMetrics {
    PortfolioLib.getPortfolioMetrics();
  };

  public query func getPerformanceMetrics() : async PortfolioTypes.PerformanceMetrics {
    PortfolioLib.getPerformanceMetrics();
  };

  public query func getInvestorCapital() : async PortfolioTypes.InvestorCapital {
    PortfolioLib.getInvestorCapital();
  };

  public query func listPipelineProjects() : async [PortfolioTypes.PipelineProject] {
    PortfolioLib.listPipelineProjects();
  };

  public query func listDistributions() : async [PortfolioTypes.Distribution] {
    PortfolioLib.listDistributions();
  };

  public query func getGeographicExposure() : async [PortfolioTypes.GeographicExposure] {
    PortfolioLib.getGeographicExposure();
  };

  public query func getFounderUpdate() : async ?PortfolioTypes.FounderUpdate {
    let c = SiteContentLib.getContent(siteContentState);
    ?{
      date = c.founderDate;
      title = c.founderTitle;
      body = c.founderBody;
      marketCommentary = c.founderMarketCommentary;
      projectNote = c.founderProjectNote;
      hasVideo = c.founderHasVideo;
    };
  };
};
