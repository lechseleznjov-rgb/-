'use client';

import { useCalculatorStore } from '@/stores';
import { formatCurrency, formatPercent } from '@/lib/calculations';
import { TrendingUp, TrendingDown, Minus, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function ResultsPanel() {
  const { results } = useCalculatorStore();
  const [copied, setCopied] = useState(false);

  if (!results) {
    return (
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#161B22] border-t border-[#30363D] flex items-center justify-center z-50">
        <p className="text-[#8B949E] text-sm">Заполните цену продавца и объём для расчёта</p>
      </div>
    );
  }

  const isPositive = results.marginPerTon > 0;
  const isNeutral = results.marginPerTon === 0;

  const StatusIcon = isPositive ? TrendingUp : isNeutral ? Minus : TrendingDown;
  const statusColor = isPositive ? 'text-brand-400' : isNeutral ? 'text-[#8B949E]' : 'text-destructive';

  const handleCopy = () => {
    const data = `
РАСЧЁТ СДЕЛКИ AGRO VELES
────────────────────────
Маржа/т: ${results.marginPerTon > 0 ? '+' : ''}${formatCurrency(results.marginPerTon)}
Общая маржа: ${results.totalMargin > 0 ? '+' : ''}${formatCurrency(results.totalMargin)}
Маржа %: ${results.marginPercent > 0 ? '+' : ''}${formatPercent(results.marginPercent)}
Стоимость денег: ${formatCurrency(results.financingCost)}
НДС к уплате: ${formatCurrency(results.vatPayable)}
────────────────────────
Создано: ${new Date().toLocaleString('ru-RU')}
    `.trim();
    navigator.clipboard.writeText(data);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#161B22] border-t border-[#30363D] z-50">
      <div className="h-full max-w-[1920px] mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar">
          {/* Margin per ton - Main KPI */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <StatusIcon className={`w-5 h-5 ${statusColor}`} />
            <div>
              <p className="text-xs text-[#8B949E]">Маржа/т</p>
              <p className={`font-mono font-bold text-lg ${statusColor}`}>
                {results.marginPerTon > 0 ? '+' : ''}
                {formatCurrency(results.marginPerTon)}
              </p>
            </div>
          </div>

          {/* Total Margin */}
          <div className="hidden sm:block flex-shrink-0">
            <p className="text-xs text-[#8B949E]">Общая маржа</p>
            <p className={`font-mono font-semibold ${statusColor}`}>
              {results.totalMargin > 0 ? '+' : ''}
              {formatCurrency(results.totalMargin)}
            </p>
          </div>

          {/* Margin % */}
          <div className="hidden md:block flex-shrink-0">
            <p className="text-xs text-[#8B949E]">Маржа %</p>
            <p className={`font-mono font-semibold ${statusColor}`}>
              {results.marginPercent > 0 ? '+' : ''}
              {formatPercent(results.marginPercent)}
            </p>
          </div>

          {/* Financing Cost */}
          <div className="hidden lg:block flex-shrink-0">
            <p className="text-xs text-[#8B949E]">Стоимость денег</p>
            <p className="font-mono font-semibold text-[#F0F6FC]">
              {formatCurrency(results.financingCost)}
            </p>
          </div>

          {/* VAT Payable */}
          <div className="hidden xl:block flex-shrink-0">
            <p className="text-xs text-[#8B949E]">НДС к уплате</p>
            <p className="font-mono font-semibold text-[#F0F6FC]">
              {formatCurrency(results.vatPayable)}
            </p>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-md text-sm font-medium transition-colors flex-shrink-0 ml-4"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline">Скопировано</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="hidden sm:inline">Копировать</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
