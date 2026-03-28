import { UserMode, TaxMode } from './enums';

export interface CalculatorInputs {
  mode: UserMode;
  taxMode: TaxMode;
  agentCommission: number | null;
  sellerPrice: number | null;
  sellerPriceWithVAT: boolean;
  buyerPrice: number | null;
  buyerPriceWithVAT: boolean;
  otherCosts: number | null;
  otherCostsWithVAT: boolean;
  volume: number | null;
  distance: number | null;
  tariff: number;
  paymentDays: number;
  financingRate: number;
  useAgrovelesLogistics: boolean;
  proposeAgroveles: boolean;
}

export interface CalculationResults {
  marginPerTon: number;
  totalMargin: number;
  marginPercent: number;
  financingCost: number;
  grossMargin: number;
  vatPayable: number;
  logisticsCost: number;
  costPriceWithVat: number;
  sellingPriceWithVat: number;
}

export interface SavedCalculation {
  id: string;
  name: string;
  inputs: CalculatorInputs;
  results: CalculationResults;
  createdAt: string;
}
