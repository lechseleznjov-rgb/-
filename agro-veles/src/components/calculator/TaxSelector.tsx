'use client';

import { TaxMode } from '@/types';
import { useCalculatorStore } from '@/stores';
import { cn } from '@/lib/utils';

export function TaxSelector() {
  const { taxMode, sellerPriceWithVAT, setInput } = useCalculatorStore();

  if (!sellerPriceWithVAT) {
    return null;
  }

  return (
    <div className="rounded-[1.25rem] border border-line bg-surface p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Налоговый режим</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {[TaxMode.OSNO, TaxMode.USN].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setInput('taxMode', item)}
            className={cn(
              'rounded-2xl border px-4 py-3 text-left transition',
              taxMode === item
                ? 'border-transparent bg-foreground text-ink-inverse'
                : 'border-line bg-surface text-foreground hover:border-line-strong hover:bg-surface-soft'
            )}
          >
            <p className="font-semibold">{item === TaxMode.OSNO ? 'ОСНО' : 'УСН'}</p>
            <p className={cn('mt-1 text-sm', taxMode === item ? 'text-white/74' : 'text-muted-foreground')}>
              {item === TaxMode.OSNO
                ? 'Подходит для полного НДС-расчёта.'
                : 'Показывает сценарий с невозмещаемым НДС.'}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
