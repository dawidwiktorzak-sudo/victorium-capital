module {
  // Supported currencies — display/formatting only, no conversion
  public type Currency = Text; // "PLN" | "ISK" | "EUR" | "USD"

  // Supported UI languages
  public type Language = Text; // "en" | "pl"

  public type UserSettings = {
    currency : Currency;
    language : Language;
  };
};
