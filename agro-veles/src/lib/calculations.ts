import { CalculatorInputs, CalculationResults } from '@/types';

// Business constants
const GOODS_VAT_RATE = 0.10;      // 10% VAT on goods
const LOGISTICS_VAT_RATE = 0.22;  // 22% VAT on logistics
const DAYS_IN_YEAR = 365;

function extractVat(priceWithVat: number, vatRate: number): number {
  return priceWithVat / (1 + vatRate);
}

function calculateVatAmount(priceWithVat: number, vatRate: number): number {
  return priceWithVat - extractVat(priceWithVat, vatRate);
}

export function calculateResults(inputs: CalculatorInputs): CalculationResults | null {
  const {
    mode,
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

  // Validate required fields
  if (!sellerPrice || !volume || volume <= 0) {
    return null;
  }

  // For trader mode, buyer price is required
  if (mode === 'trader' && (!buyerPrice || buyerPrice <= 0)) {
    return null;
  }

  // === 1. Calculate prices without VAT ===
  const sellerPriceWithoutVat = sellerPriceWithVAT
    ? extractVat(sellerPrice, GOODS_VAT_RATE)
    : sellerPrice;

  const buyerPriceWithoutVat = mode === 'trader'
    ? (buyerPriceWithVAT ? extractVat(buyerPrice!, GOODS_VAT_RATE) : buyerPrice!)
    : sellerPriceWithoutVat;

  const otherCostsWithoutVat = otherCosts
    ? (otherCostsWithVAT ? extractVat(otherCosts, GOODS_VAT_RATE) : otherCosts)
    : 0;

  // === 2. Calculate logistics ===
  const logisticsCostPerTonRaw = (distance || 0) * (tariff || 0);
  const logisticsVatAmount = logisticsCostPerTonRaw * LOGISTICS_VAT_RATE;
  const logisticsCostPerTon = logisticsCostPerTonRaw;

  // === 3. Cost price (without VAT) ===
  const costPriceWithoutVat = sellerPriceWithoutVat + otherCostsWithoutVat + logisticsCostPerTon;

  // === 4. Cost price with VAT ===
  const sellerVatAmount = sellerPriceWithVAT
    ? calculateVatAmount(sellerPrice, GOODS_VAT_RATE)
    : 0;
  const otherCostsVatAmount = otherCosts && otherCostsWithVAT
    ? calculateVatAmount(otherCosts, GOODS_VAT_RATE)
    : 0;
  
  const costPriceWithVat = sellerPrice + (otherCosts || 0) + logisticsCostPerTonRaw + logisticsVatAmount;

  // === 5. Selling price with VAT ===
  const sellingPriceWithVat = mode === 'trader'
    ? (buyerPrice || 0)
    : sellerPrice;

  // === 6. Gross margin ===
  const grossMarginPerTon = buyerPriceWithoutVat - costPriceWithoutVat;
  const totalGrossMargin = grossMarginPerTon * volume;

  // === 7. Financing cost ===
  const totalDealAmount = costPriceWithVat * volume;
  const totalFinancingCost = paymentDays > 0
    ? totalDealAmount * (financingRate / 100) * (paymentDays / DAYS_IN_YEAR)
    : 0;
  const financingCostPerTon = volume > 0 ? totalFinancingCost / volume : 0;

  // === 8. Margin before tax ===
  const marginPerTonBeforeTax = grossMarginPerTon - financingCostPerTon;

  // === 9. VAT calculation ===
  const vatFromSales = buyerPriceWithVAT && mode === 'trader'
    ? calculateVatAmount(buyerPrice!, GOODS_VAT_RATE) * volume
    : 0;

  let vatDeduction = 0;
  if (sellerPriceWithVAT && taxMode === 'osno') {
    vatDeduction += sellerVatAmount * volume;
  }
  if (otherCosts && otherCostsWithVAT) {
    vatDeduction += otherCostsVatAmount * volume;
  }
  vatDeduction += logisticsVatAmount * volume;

  const vatToPay = vatFromSales - vatDeduction;

  // === 10. Net margin ===
  // For USN: VAT is not deductible, so it's an expense
  const vatExpense = taxMode === 'usn' && sellerPriceWithVAT
    ? sellerVatAmount * volume
    : 0;

  const totalMargin = (marginPerTonBeforeTax * volume) - vatExpense;
  const marginPerTon = volume > 0 ? totalMargin / volume : 0;

  // === 11. Margin percentage ===
  const marginPercent = costPriceWithoutVat > 0
    ? (marginPerTon / costPriceWithoutVat) * 100
    : 0;

  // Round to 2 decimal places
  return {
    marginPerTon: Math.round(marginPerTon * 100) / 100,
    totalMargin: Math.round(totalMargin * 100) / 100,
    marginPercent: Math.round(marginPercent * 100) / 100,
    financingCost: Math.round(financingCostPerTon * 100) / 100,
    grossMargin: Math.round(totalGrossMargin * 100) / 100,
    vatPayable: Math.round(vatToPay * 100) / 100,
    logisticsCost: Math.round(logisticsCostPerTon * 100) / 100,
    costPriceWithVat: Math.round(costPriceWithVat * 100) / 100,
    sellingPriceWithVat: Math.round(sellingPriceWithVat * 100) / 100,
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('ru-RU').format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}
