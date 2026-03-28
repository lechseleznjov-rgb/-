'use client';

import { BadgeDollarSign, Briefcase, Coins, Package } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCalculatorStore } from '@/stores';
import { UserMode } from '@/types';
import { TaxSelector } from './TaxSelector';

function VatSwitch({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (nextValue: boolean) => void;
}) {
  return (
    <div className="segmented grid grid-cols-2">
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`segmented-option ${value ? 'segmented-option-active' : ''}`}
      >
        С НДС
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`segmented-option ${!value ? 'segmented-option-active' : ''}`}
      >
        Без НДС
      </button>
    </div>
  );
}

export function PriceSection() {
  const {
    agentCommission,
    sellerPrice,
    sellerPriceWithVAT,
    buyerPrice,
    buyerPriceWithVAT,
    otherCosts,
    otherCostsWithVAT,
    volume,
    mode,
    setInput,
  } = useCalculatorStore();

  if (mode === UserMode.AGENT) {
    return (
      <section className="section-card-soft">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-olive-strong shadow-sm">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <h3 className="display-subtle text-xl text-foreground">Агентский расчёт</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Укажите комиссию на тонну и объём. Сайт покажет только конечный заработок агента.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium text-ink-soft">
              <BadgeDollarSign className="h-4 w-4" />
              Комиссия, ₽/т
            </Label>
            <Input
              type="number"
              placeholder="Например 450"
              value={agentCommission ?? ''}
              onChange={(event) =>
                setInput('agentCommission', event.target.value ? Number(event.target.value) : null)
              }
              className="bg-surface"
            />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium text-ink-soft">
              <Package className="h-4 w-4" />
              Объём, тонн
            </Label>
            <Input
              type="number"
              placeholder="Например 500"
              value={volume ?? ''}
              onChange={(event) => setInput('volume', event.target.value ? Number(event.target.value) : null)}
              className="bg-surface"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium text-ink-soft">
            <Coins className="h-4 w-4" />
            Быстрый выбор объёма
          </Label>
          <div className="flex flex-wrap gap-2">
            {[300, 500, 1000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setInput('volume', preset)}
                className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface-soft"
              >
                {preset} т
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-card-soft">
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface text-olive-strong shadow-sm">
          <BadgeDollarSign className="h-5 w-5" />
        </div>
        <div>
          <h3 className="display-subtle text-xl text-foreground">Цены и объём</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Сначала внесите цену продавца и объём. Для режима трейдера добавьте цену покупателя.
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_180px]">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink-soft">Цена продавца, ₽/т</Label>
            <Input
              type="number"
              placeholder="Например 16850"
              value={sellerPrice ?? ''}
              onChange={(event) =>
                setInput('sellerPrice', event.target.value ? Number(event.target.value) : null)
              }
              className="bg-surface"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink-soft">Формат цены</Label>
            <VatSwitch value={sellerPriceWithVAT} onChange={(nextValue) => setInput('sellerPriceWithVAT', nextValue)} />
          </div>
        </div>

        <TaxSelector />

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_180px]">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink-soft">Цена покупателя, ₽/т</Label>
            <Input
              type="number"
              placeholder="Например 18200"
              value={buyerPrice ?? ''}
              onChange={(event) =>
                setInput('buyerPrice', event.target.value ? Number(event.target.value) : null)
              }
              className="bg-surface"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink-soft">Формат цены</Label>
            <VatSwitch value={buyerPriceWithVAT} onChange={(nextValue) => setInput('buyerPriceWithVAT', nextValue)} />
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_180px]">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink-soft">Прочие расходы, ₽/т</Label>
            <Input
              type="number"
              placeholder="Погрузка, лаборатория, перевалка"
              value={otherCosts ?? ''}
              onChange={(event) =>
                setInput('otherCosts', event.target.value ? Number(event.target.value) : null)
              }
              className="bg-surface"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-medium text-ink-soft">Формат цены</Label>
            <VatSwitch value={otherCostsWithVAT} onChange={(nextValue) => setInput('otherCostsWithVAT', nextValue)} />
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium text-ink-soft">
              <Package className="h-4 w-4" />
              Объём, тонн
            </Label>
            <Input
              type="number"
              placeholder="Например 500"
              value={volume ?? ''}
              onChange={(event) => setInput('volume', event.target.value ? Number(event.target.value) : null)}
              className="bg-surface"
            />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium text-ink-soft">
              <Coins className="h-4 w-4" />
              Быстрый выбор
            </Label>
            <div className="flex flex-wrap gap-2">
              {[300, 500, 1000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInput('volume', preset)}
                  className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-foreground transition hover:bg-surface-soft"
                >
                  {preset} т
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
