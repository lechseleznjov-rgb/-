'use client';

import { Route, Truck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCalculatorStore } from '@/stores';
import { formatCurrency } from '@/lib/utils';

export function LogisticsSection() {
  const { distance, tariff, setInput } = useCalculatorStore();

  const logisticsCost = (distance || 0) * (tariff || 0);

  return (
    <section className="section-card">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-olive-soft text-olive-strong">
          <Truck className="h-5 w-5" />
        </div>
        <div>
          <h3 className="display-subtle text-xl text-foreground">Логистика</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Укажите расстояние и тариф, чтобы сразу увидеть транспортное плечо сделки.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-ink-soft">Расстояние, км</span>
          <Input
            type="number"
            placeholder="Например 320"
            value={distance ?? ''}
            onChange={(event) => setInput('distance', event.target.value ? Number(event.target.value) : null)}
            className="bg-surface-soft"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-ink-soft">Тариф, ₽/км/т</span>
          <Input
            type="number"
            placeholder="3.5"
            value={tariff}
            onChange={(event) => setInput('tariff', event.target.value ? Number(event.target.value) : 0)}
            className="bg-surface-soft"
          />
        </label>
      </div>

      <div className="rounded-[1.35rem] border border-line bg-surface-muted px-4 py-4">
        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink-muted">
          <Route className="h-4 w-4" />
          Стоимость логистики
        </div>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-3xl font-semibold text-foreground">{logisticsCost ? formatCurrency(logisticsCost) : '—'}</p>
            <p className="mt-1 text-sm text-muted-foreground">На тонну без НДС, с автоматическим учётом в марже.</p>
          </div>
          <div className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink-soft">
            {distance || 0} км × {tariff || 0} ₽
          </div>
        </div>
      </div>
    </section>
  );
}
