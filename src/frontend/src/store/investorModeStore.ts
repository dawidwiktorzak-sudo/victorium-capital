import { create } from "zustand";

interface InvestorModeState {
  isInvestorModePreview: boolean;
  setInvestorModePreview: (value: boolean) => void;
  toggleInvestorMode: () => void;
}

export const useInvestorModeStore = create<InvestorModeState>((set) => ({
  isInvestorModePreview: false,
  setInvestorModePreview: (value) => set({ isInvestorModePreview: value }),
  toggleInvestorMode: () =>
    set((state) => ({ isInvestorModePreview: !state.isInvestorModePreview })),
}));
