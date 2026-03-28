'use client';

import { useState } from 'react';
import { Check, Copy, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { useCalculatorStore } from '@/stores';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils';
import { UserMode } from '@/types';

function ResultTile({
  label,
  value,
  emphasized = false,
}: {
  label: string;
  value: string;
  emphasized?: boolean;
}) {
  return (
    <div
      className={
        emphasized
          ? 'min-w-[190px] rounded-[1.25rem] border border-[color:var(--bottom-bar-border)] bg-[color:var(--bottom-bar-surface-strong)] px-4 py-3'
          : 'min-w-[150px] rounded-[1.25rem] border border-[color:var(--bottom-bar-border)] bg-[color:var(--bottom-bar-surface)] px-4 py-3'
      }
    >
      <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--bottom-bar-text-soft)]">{label}</p>
      <p
        className={
          emphasized
            ? 'mt-1 text-lg font-semibold text-[color:var(--bottom-bar-positive)]'
            : 'mt-1 text-lg font-semibold text-[color:var(--bottom-bar-text)]'
        }
      >
        {value}
      </p>
    </div>
  );
}

export function ResultsPanel() {
  const { mode, results, agentCommission, volume } = useCalculatorStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!results) {
      return;
    }

    const report =
      mode === UserMode.AGENT
        ? [
            'AGRO VELES — агентский расчет',
            `Комиссия / т: ${formatCurrency(results.marginPerTon)}`,
            `Объем: ${formatNumber(volume ?? 0)} т`,
            `Конечный заработок: ${formatCurrency(results.totalMargin)}`,
          ].join('\n')
        : [
            'AGRO VELES — трейдерский расчет',
            `Маржа / т: ${results.marginPerTon > 0 ? '+' : ''}${formatCurrency(results.marginPerTon)}`,
            `Общая маржа: ${results.totalMargin > 0 ? '+' : ''}${formatCurrency(results.totalMargin)}`,
            `Маржа %: ${results.marginPercent > 0 ? '+' : ''}${formatPercent(results.marginPercent)}`,
            `Стоимость денег: ${formatCurrency(results.financingCost)}`,
            `Логистика: ${formatCurrency(results.logisticsCost)}`,
            `НДС: ${formatCurrency(results.vatPayable)}`,
          ].join('\n');

    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!results) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[color:var(--bottom-bar-border)] [background-image:var(--bottom-bar-bg)] text-[color:var(--bottom-bar-text)] shadow-[0_-18px_40px_rgba(17,17,17,0.22)] backdrop-blur-xl">
        <div className="app-shell py-4 text-sm text-[color:var(--bottom-bar-text-soft)]">
          {mode === UserMode.AGENT
            ? 'Заполните комиссию и объем, чтобы увидеть конечный заработок агента.'
            : 'Заполните цену и объем, чтобы увидеть маржу, стоимость денег и условия сделки.'}
        </div>
      </div>
    );
  }

  const isPositive = results.marginPerTon > 0;
  const isNeutral = results.marginPerTon === 0;
  const StatusIcon = isPositive ? TrendingUp : isNeutral ? Minus : TrendingDown;
  const statusColor = isPositive
    ? 'text-[color:var(--bottom-bar-positive)]'
    : isNeutral
      ? 'text-[color:var(--bottom-bar-text-soft)]'
      : 'text-[color:var(--bottom-bar-negative)]';
  const statusBackground = isPositive
    ? 'border-[color:var(--bottom-bar-border)] bg-[color:var(--bottom-bar-surface-strong)]'
    : isNeutral
      ? 'border-[color:var(--bottom-bar-border)] bg-[color:var(--bottom-bar-surface)]'
      : 'border-[rgba(181,83,67,0.35)] bg-[linear-gradient(90deg,rgba(76,24,18,0.68),rgba(65,18,14,0.8))]';

  const copyButtonLabel = copied ? 'Скопировано' : 'Скопировать';

  if (mode === UserMode.AGENT) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[color:var(--bottom-bar-border)] [background-image:var(--bottom-bar-bg)] text-[color:var(--bottom-bar-text)] shadow-[0_-18px_40px_rgba(17,17,17,0.22)] backdrop-blur-xl">
        <div className="app-shell flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto no-scrollbar">
            <div className="chip-dark shrink-0 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em]">
              Агентский режим
            </div>

            <ResultTile
              label="Комиссия / т"
              value={agentCommission ? formatCurrency(agentCommission) : formatCurrency(results.marginPerTon)}
            />
            <ResultTile label="Объем" value={`${formatNumber(volume ?? 0)} т`} />
            <ResultTile label="Конечный заработок" value={formatCurrency(results.totalMargin)} emphasized />
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,var(--gold)_0%,var(--gold-strong)_46%,var(--emerald)_100%)] px-5 text-sm font-semibold text-night transition hover:brightness-[1.03] lg:min-w-[170px]"
          >
            {copied ? <Check className="icon-action" /> : <Copy className="icon-action" />}
            <span>{copyButtonLabel}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[color:var(--bottom-bar-border)] [background-image:var(--bottom-bar-bg)] text-[color:var(--bottom-bar-text)] shadow-[0_-18px_40px_rgba(17,17,17,0.22)] backdrop-blur-xl">
      <div className="app-shell flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto no-scrollbar">
          <div className="chip-dark shrink-0 rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em]">
            Трейдерский режим
          </div>

          <div className={`min-w-[176px] rounded-[1.25rem] border px-4 py-3 ${statusBackground}`}>
            <div className="flex items-center gap-3">
              <StatusIcon className={`icon-section ${statusColor}`} />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--bottom-bar-text-soft)]">Маржа / т</p>
                <p className={`text-lg font-semibold ${statusColor}`}>
                  {results.marginPerTon > 0 ? '+' : ''}
                  {formatCurrency(results.marginPerTon)}
                </p>
              </div>
            </div>
          </div>

          <ResultTile
            label="Общая маржа"
            value={`${results.totalMargin > 0 ? '+' : ''}${formatCurrency(results.totalMargin)}`}
          />
          <ResultTile label="Маржа %" value={formatPercent(results.marginPercent)} />
          <ResultTile label="Стоимость денег" value={formatCurrency(results.financingCost)} />
          <ResultTile label="НДС" value={formatCurrency(results.vatPayable)} />
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,var(--gold)_0%,var(--gold-strong)_46%,var(--emerald)_100%)] px-5 text-sm font-semibold text-night transition hover:brightness-[1.03] lg:min-w-[170px]"
        >
          {copied ? <Check className="icon-action" /> : <Copy className="icon-action" />}
          <span>{copyButtonLabel}</span>
        </button>
      </div>
    </div>
  );
}
