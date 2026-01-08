import { create } from "zustand";

export type MacroResult = {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  goal: string;
  note?: string;
};

type MacroState = {
  result?: MacroResult;
  setResult: (result?: MacroResult) => void;
};

export const useMacroStore = create<MacroState>((set) => ({
  result: undefined,
  setResult: (result) => set({ result }),
}));
