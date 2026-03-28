'use client';

import { BookCheck } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useCalculatorStore } from '@/stores';
import { UserMode } from '@/types';
import { FinanceSection } from './FinanceSection';
import { LogisticsSection } from './LogisticsSection';
import { ModeSelector } from './ModeSelector';
import { PriceSection } from './PriceSection';

export function CalculatorContainer() {
  const { mode } = useCalculatorStore();

  return (
    <Card className="panel overflow-hidden">
      <div className="border-b border-line bg-surface-soft p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foreground text-ink-inverse">
            <BookCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="section-title">Калькулятор сделки</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {mode === UserMode.AGENT
                ? 'В режиме агента оставляем только комиссию, объём и конечный заработок.'
                : 'Считайте трейдерскую маржу и условия сделки по тем же карточкам, что видит клиент.'}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <ModeSelector />
        </div>
      </div>

      <div className="space-y-4 p-5 xl:p-6">
        <PriceSection />
        {mode === UserMode.TRADER ? (
          <>
            <LogisticsSection />
            <FinanceSection />
          </>
        ) : null}
      </div>
    </Card>
  );
}
