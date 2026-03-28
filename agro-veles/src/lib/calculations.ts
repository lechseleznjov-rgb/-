import { CalculationResults, CalculatorInputs, TaxMode, UserMode } from '@/types';

const GOODS_VAT_RATE = 0.1;
const LOGISTICS_VAT_RATE = 0.22;
const DAYS_IN_YEAR = 365;

function extractVat(priceWithVat: number, vatRate: number): number {
  return priceWithVat / (1 + vatRate);
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

function toPriceWithoutVat(value: number, withVat: boolean, vatRate: number): number {
  return withVat ? extractVat(value, vatRate) : value;
}

function toPriceWithVat(value: number, withVat: boolean, vatRate: number): number {
  return withVat ? value : value * (1 + vatRate);
}

function calculateFinancing(amount: number, paymentDays: number, financingRate: number): number {
  if (paymentDays <= 0 || amount <= 0) {
    return 0;
  }

  return amount * (financingRate / 100) * (paymentDays / DAYS_IN_YEAR);
}

function buildResults(results: CalculationResults): CalculationResults {
  return {
    marginPerTon: roundMoney(results.marginPerTon),
    totalMargin: roundMoney(results.totalMargin),
    marginPercent: roundMoney(results.marginPercent),
    financingCost: roundMoney(results.financingCost),
    grossMargin: roundMoney(results.grossMargin),
    vatPayable: roundMoney(results.vatPayable),
    logisticsCost: roundMoney(results.logisticsCost),
    costPriceWithVat: roundMoney(results.costPriceWithVat),
    sellingPriceWithVat: roundMoney(results.sellingPriceWithVat),
  };
}

function calculateTraderResults(inputs: CalculatorInputs): CalculationResults | null {
  const {
    taxMode,
    sellerPrice,
    sellerPriceWithVAT,
    buyerPrice,
    buyerPriceWithVAT,
    otherCosts,
    otherCostsWithVAT,
    volume,
    distance,
    tariff,
    paymentDays,
    financingRate,
  } = inputs;

  if (!sellerPrice || !buyerPrice || !volume || volume <= 0) {
    return null;
  }

  const sellerPriceWithoutVat = toPriceWithoutVat(sellerPrice, sellerPriceWithVAT, GOODS_VAT_RATE);
  const buyerPriceWithoutVat = toPriceWithoutVat(buyerPrice, buyerPriceWithVAT, GOODS_VAT_RATE);
  const otherCostsWithoutVat = otherCosts
    ? toPriceWithoutVat(otherCosts, otherCostsWithVAT, GOODS_VAT_RATE)
    : 0;

  const sellerPriceWithVat = toPriceWithVat(sellerPrice, sellerPriceWithVAT, GOODS_VAT_RATE);
  const buyerPriceWithVatValue = toPriceWithVat(buyerPrice, buyerPriceWithVAT, GOODS_VAT_RATE);
  const otherCostsWithVat = otherCosts
    ? toPriceWithVat(otherCosts, otherCostsWithVAT, GOODS_VAT_RATE)
    : 0;

  const sellerVatAmount = sellerPriceWithVat - sellerPriceWithoutVat;
  const otherCostsVatAmount = otherCostsWithVat - otherCostsWithoutVat;

  const logisticsCostPerTon = (distance || 0) * (tariff || 0);
  const logisticsVatAmount = logisticsCostPerTon * LOGISTICS_VAT_RATE;

  const costPriceWithoutVat = sellerPriceWithoutVat + otherCostsWithoutVat + logisticsCostPerTon;
  const costPriceWithVat = sellerPriceWithVat + otherCostsWithVat + logisticsCostPerTon + logisticsVatAmount;
  const grossMarginPerTon = buyerPriceWithoutVat - costPriceWithoutVat;
  const totalGrossMargin = grossMarginPerTon * volume;

  const totalFinancingCost = calculateFinancing(costPriceWithVat * volume, paymentDays, financingRate);
  const financingCostPerTon = totalFinancingCost / volume;
  const marginPerTonBeforeTax = grossMarginPerTon - financingCostPerTon;

  const vatFromSales = buyerPriceWithVAT ? (buyerPriceWithVatValue - buyerPriceWithoutVat) * volume : 0;
  const deductibleVat =
    taxMode === TaxMode.OSNO
      ? (sellerVatAmount + otherCostsVatAmount + logisticsVatAmount) * volume
      : 0;
  const vatPayable = vatFromSales - deductibleVat;
  const vatExpense =
    taxMode === TaxMode.USN
      ? (sellerVatAmount + otherCostsVatAmount + logisticsVatAmount) * volume
      : 0;

  const totalMargin = marginPerTonBeforeTax * volume - vatExpense;
  const marginPerTon = totalMargin / volume;
  const marginPercent = costPriceWithoutVat > 0 ? (marginPerTon / costPriceWithoutVat) * 100 : 0;

  return buildResults({
    marginPerTon,
    totalMargin,
    marginPercent,
    financingCost: financingCostPerTon,
    grossMargin: totalGrossMargin,
    vatPayable,
    logisticsCost: logisticsCostPerTon,
    costPriceWithVat,
    sellingPriceWithVat: buyerPriceWithVatValue,
  });
}

function calculateAgentResults(inputs: CalculatorInputs): CalculationResults | null {
  const { agentCommission, volume } = inputs;

  if (!agentCommission || !volume || volume <= 0) {
    return null;
  }

  const commissionPerTon = agentCommission;
  const totalCommission = commissionPerTon * volume;
  const marginPerTon = commissionPerTon;
  const totalMargin = totalCommission;

  return buildResults({
    marginPerTon,
    totalMargin,
    marginPercent: 0,
    financingCost: 0,
    grossMargin: totalCommission,
    vatPayable: 0,
    logisticsCost: 0,
    costPriceWithVat: 0,
    sellingPriceWithVat: 0,
  });
}

export function calculateResults(inputs: CalculatorInputs): CalculationResults | null {
  if (inputs.mode === UserMode.AGENT) {
    return calculateAgentResults(inputs);
  }

  return calculateTraderResults(inputs);
}
