module {
  public type SiteContent = {
    heroHeadline : Text;
    heroSubtext : Text;
    founderTitle : Text;
    founderBody : Text;
    founderMarketCommentary : Text;
    founderProjectNote : Text;
    founderHasVideo : Bool;
    founderDate : Text;
    aboutTitle : Text;
    aboutSubtext : Text;
  };

  public type SiteContentInput = {
    heroHeadline : ?Text;
    heroSubtext : ?Text;
    founderTitle : ?Text;
    founderBody : ?Text;
    founderMarketCommentary : ?Text;
    founderProjectNote : ?Text;
    founderHasVideo : ?Bool;
    founderDate : ?Text;
    aboutTitle : ?Text;
    aboutSubtext : ?Text;
  };
};
