'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CalculatorInputs, CalculationResults, SavedCalculation } from '@/types';
import { UserMode, TaxMode } from '@/types/enums';
import { calculateResults } from '@/lib/calculations';

interface CalculatorStore extends CalculatorInputs {
  results: CalculationResults | null;
  savedCalculations: SavedCalculation[];
  setInput: <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => void;
  calculate: () => void;
  saveCalculation: (name: string) => void;
  loadCalculation: (id: string) => void;
  deleteCalculation: (id: string) => void;
  reset: () => void;
  fillFromOrder: (order: { price: number; priceWithVAT: boolean; volume: number }) => void;
}

const initialInputs: CalculatorInputs = {
  mode: UserMode.TRADER,
  taxMode: TaxMode.OSNO,
  sellerPrice: null,
  sellerPriceWithVAT: true,
  buyerPrice: null,
  buyerPriceWithVAT: true,
  otherCosts: null,
  otherCostsWithVAT: true,
  volume: null,
  distance: null,
  tariff: 3.5,
  paymentDays: 0,
  financingRate: 18,
  useAgrovelesLogistics: false,
  proposeAgroveles: false,
};

export const useCalculatorStore = create<CalculatorStore>()(
  persist(
    (set, get) => ({
      ...initialInputs,
      results: null,
      savedCalculations: [],

      setInput: (key, value) => {
        set((state) => ({ ...state, [key]: value }));
        // Auto-calculate after a short delay
        setTimeout(() => get().calculate(), 50);
      },

      calculate: () => {
        const state = get();
        const results = calculateResults(state);
        set({ results });
      },

      saveCalculation: (name) => {
        const state = get();
        if (!state.results) return;

        const saved: SavedCalculation = {
          id: crypto.randomUUID(),
          name,
          inputs: {
            mode: state.mode,
            taxMode: state.taxMode,
            sellerPrice: state.sellerPrice,
            sellerPriceWithVAT: state.sellerPriceWithVAT,
            buyerPrice: state.buyerPrice,
            buyerPriceWithVAT: state.buyerPriceWithVAT,
            otherCosts: state.otherCosts,
            otherCostsWithVAT: state.otherCostsWithVAT,
            volume: state.volume,
            distance: state.distance,
            tariff: state.tariff,
            paymentDays: state.paymentDays,
            financingRate: state.financingRate,
            useAgrovelesLogistics: state.useAgrovelesLogistics,
            proposeAgroveles: state.proposeAgroveles,
          },
          results: state.results,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          savedCalculations: [saved, ...state.savedCalculations].slice(0, 50),
        }));
      },

      loadCalculation: (id) => {
        const state = get();
        const saved = state.savedCalculations.find((c) => c.id === id);
        if (!saved) return;

        set({
          ...saved.inputs,
          results: saved.results,
        });
      },

      deleteCalculation: (id) => {
        set((state) => ({
          savedCalculations: state.savedCalculations.filter((c) => c.id !== id),
        }));
      },

      reset: () => {
        set({ ...initialInputs, results: null });
      },

      fillFromOrder: (order) => {
        set({
          sellerPrice: order.price,
          sellerPriceWithVAT: order.priceWithVAT,
          volume: order.volume,
        });
        setTimeout(() => get().calculate(), 50);
      },
    }),
    {
      name: 'calculator-storage',
      partialize: (state) => ({
        savedCalculations: state.savedCalculations,
        mode: state.mode,
        taxMode: state.taxMode,
      }),
    }
  )
);
