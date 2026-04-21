import { create } from "zustand";
import type { Currency, Language } from "../types/locale";

interface LocaleState {
  currency: Currency;
  language: Language;
  setCurrency: (currency: Currency) => void;
  setLanguage: (language: Language) => void;
}

export const useLocaleStore = create<LocaleState>((set) => ({
  currency: "USD",
  language: "en",
  setCurrency: (currency) => set({ currency }),
  setLanguage: (language) => set({ language }),
}));
