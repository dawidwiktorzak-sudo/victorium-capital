import type { Currency, Language } from "../types/locale";

const LOCALE_MAP: Record<Language, string> = {
  en: "en-US",
  pl: "pl-PL",
};

export function formatCurrency(
  amount: number | bigint,
  currency: Currency,
  language: Language,
): string {
  const locale = LOCALE_MAP[language];
  const num = typeof amount === "bigint" ? Number(amount) : amount;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "symbol",
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatCurrencyCents(
  amountCents: number | bigint,
  currency: Currency,
  language: Language,
): string {
  const locale = LOCALE_MAP[language];
  const num =
    (typeof amountCents === "bigint" ? Number(amountCents) : amountCents) / 100;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "symbol",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export function formatDate(
  date: number | bigint | string,
  language: Language,
): string {
  const locale = LOCALE_MAP[language];
  let d: Date;

  if (typeof date === "bigint") {
    if (date === 0n) return "—";
    // Backend returns nanoseconds; JS Date expects milliseconds
    d = new Date(Number(date) / 1_000_000);
  } else if (typeof date === "number") {
    if (date === 0) return "—";
    d = new Date(date);
  } else {
    if (!date) return "—";
    d = new Date(date);
  }

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}
