'use client';

import { Landmark, Percent } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useCalculatorStore } from '@/stores';

export function FinanceSection() {
  const { paymentDays, financingRate, setInput } = useCalculatorStore();

  return (
    <section className="section-card">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-wheat-soft text-wheat">
          <Landmark className="h-5 w-5" />
        </div>
        <div>
          <h3 className="display-subtle text-xl text-foreground">Финансирование</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Сценарий постоплаты влияет на стоимость денег, поэтому держим его прямо в калькуляторе.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-ink-soft">Постоплата, дней</span>
          <Input
            type="number"
            placeholder="0"
            value={paymentDays}
            onChange={(event) => setInput('paymentDays', event.target.value ? Number(event.target.value) : 0)}
            className="bg-surface-soft"
          />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-ink-soft">
            <Percent className="h-4 w-4" />
            Ставка, % годовых
          </span>
          <Input
            type="number"
            placeholder="18"
            value={financingRate}
            onChange={(event) => setInput('financingRate', event.target.value ? Number(event.target.value) : 0)}
            className="bg-surface-soft"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {[0, 5, 7, 10, 14, 21, 30].map((days) => (
          <button
            key={days}
            type="button"
            onClick={() => setInput('paymentDays', days)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              paymentDays === days
                ? 'border-transparent bg-foreground text-ink-inverse'
                : 'border-line bg-surface-soft text-foreground hover:bg-muted'
            }`}
          >
            {days === 0 ? 'Предоплата' : `${days} дн`}
          </button>
        ))}
      </div>
    </section>
  );
}
