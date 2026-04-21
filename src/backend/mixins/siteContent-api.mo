import SiteContentLib "../lib/siteContent";
import SiteContentTypes "../types/siteContent";
import AdminLib "../lib/admins";

mixin (siteContentState : SiteContentLib.State, adminsState : AdminLib.State) {
  public query func getSiteContent() : async SiteContentTypes.SiteContent {
    SiteContentLib.getContent(siteContentState);
  };

  public shared ({ caller }) func updateSiteContent(input : SiteContentTypes.SiteContentInput) : async Bool {
    if (not AdminLib.isAdmin(adminsState, caller)) {
      return false;
    };
    SiteContentLib.updateContent(siteContentState, input);
    true;
  };
};
