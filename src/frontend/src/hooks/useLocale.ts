import { formatCurrency, formatCurrencyCents, formatDate } from "../lib/locale";
import { en } from "../locales/en";
import { pl } from "../locales/pl";
import { useLocaleStore } from "../store/localeStore";
import type { Currency, Language } from "../types/locale";

type Translations = typeof en;

const translations: Record<Language, Translations> = { en, pl };

export function useLocale() {
  const { currency, language, setCurrency, setLanguage } = useLocaleStore();

  const t = translations[language];

  return {
    t,
    language,
    currency,
    setCurrency,
    setLanguage,
    formatCurrency: (amount: number | bigint) =>
      formatCurrency(amount, currency, language),
    formatCurrencyCents: (amountCents: number | bigint) =>
      formatCurrencyCents(amountCents, currency, language),
    formatDate: (date: number | bigint | string) => formatDate(date, language),
  };
}

export type { Currency, Language, Translations };
