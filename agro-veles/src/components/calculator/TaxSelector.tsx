'use client';

import { TaxMode } from '@/types';
import { useCalculatorStore } from '@/stores';
import { Button } from '@/components/ui/button';

export function TaxSelector() {
  const { taxMode, sellerPriceWithVAT, setInput } = useCalculatorStore();

  if (!sellerPriceWithVAT) return null;

  return (
    <div className="flex gap-1">
      <Button
        variant={taxMode === TaxMode.OSNO ? 'default' : 'outline'}
        size="sm"
        onClick={() => setInput('taxMode', TaxMode.OSNO)}
        className={taxMode === TaxMode.OSNO ? 'bg-brand-500' : 'border-[#30363D]'}
      >
        ОСНО
      </Button>
      <Button
        variant={taxMode === TaxMode.USN ? 'default' : 'outline'}
        size="sm"
        onClick={() => setInput('taxMode', TaxMode.USN)}
        className={taxMode === TaxMode.USN ? 'bg-brand-500' : 'border-[#30363D]'}
      >
        УСН
      </Button>
    </div>
  );
}
