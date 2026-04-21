export type Currency = "USD" | "PLN" | "ISK" | "EUR";
export type Language = "en" | "pl";

export interface LocaleSettings {
  currency: Currency;
  language: Language;
}
