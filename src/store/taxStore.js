import { create } from "zustand";

const useTaxStore = create((set) => ({
  taxes: [],
  setTaxes: (taxes) => set({ taxes }),
}));

export default useTaxStore;