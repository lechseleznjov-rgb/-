'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { CalculationResults, CalculatorInputs, Order, SavedCalculation } from '@/types';
import { ListingBoard, TaxMode, UserMode } from '@/types/enums';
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
  fillFromOrder: (order: Order) => void;
}

const initialInputs: CalculatorInputs = {
  mode: UserMode.TRADER,
  taxMode: TaxMode.OSNO,
  agentCommission: null,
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
  useAgrovelesLogistics: true,
  proposeAgroveles: true,
};

let recalculateTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleRecalculation(calculate: () => void) {
  if (recalculateTimer) {
    clearTimeout(recalculateTimer);
  }

  recalculateTimer = setTimeout(calculate, 120);
}

export const useCalculatorStore = create<CalculatorStore>()(
  persist(
    (set, get) => ({
      ...initialInputs,
      results: null,
      savedCalculations: [],

      setInput: (key, value) => {
        set((state) => ({ ...state, [key]: value }));
        scheduleRecalculation(() => get().calculate());
      },

      calculate: () => {
        const state = get();
        const results = calculateResults(state);
        set({ results });
      },

      saveCalculation: (name) => {
        const state = get();

        if (!state.results) {
          return;
        }

        const saved: SavedCalculation = {
          id: crypto.randomUUID(),
          name,
          inputs: {
            mode: state.mode,
            taxMode: state.taxMode,
            agentCommission: state.agentCommission,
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

        set((currentState) => ({
          savedCalculations: [saved, ...currentState.savedCalculations].slice(0, 25),
        }));
      },

      loadCalculation: (id) => {
        const saved = get().savedCalculations.find((calculation) => calculation.id === id);

        if (!saved) {
          return;
        }

        set({
          ...saved.inputs,
          results: saved.results,
        });
      },

      deleteCalculation: (id) => {
        set((state) => ({
          savedCalculations: state.savedCalculations.filter((calculation) => calculation.id !== id),
        }));
      },

      reset: () => {
        set({ ...initialInputs, results: null });
      },

      fillFromOrder: (order) => {
        const nextInputs: Partial<CalculatorStore> = {
          volume: order.volume,
          paymentDays: order.paymentDays,
          proposeAgroveles:
            order.board === ListingBoard.PARTNER_REQUESTS ||
            order.board === ListingBoard.COMPANY_DEMAND,
        };

        if (order.board === ListingBoard.COMPANY_OFFERS) {
          nextInputs.sellerPrice = order.price;
          nextInputs.sellerPriceWithVAT = order.priceWithVAT;
        } else {
          nextInputs.buyerPrice = order.price;
          nextInputs.buyerPriceWithVAT = order.priceWithVAT;
          nextInputs.mode = UserMode.TRADER;
        }

        set(nextInputs);
        scheduleRecalculation(() => get().calculate());
      },
    }),
    {
      name: 'agroveles-calculator',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        savedCalculations: state.savedCalculations,
        mode: state.mode,
        taxMode: state.taxMode,
        tariff: state.tariff,
        financingRate: state.financingRate,
      }),
    }
  )
);
