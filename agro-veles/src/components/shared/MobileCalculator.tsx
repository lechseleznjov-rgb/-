'use client';

import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CalculatorContainer } from '@/components/calculator';

export function MobileCalculator() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="fixed bottom-[5.8rem] right-4 z-40 h-12 rounded-full border border-[color:var(--bottom-bar-border)] bg-[color:var(--foreground)] px-5 text-sm font-semibold text-[color:var(--ink-inverse)] shadow-panel hover:brightness-[1.04] lg:hidden">
          <Calculator className="icon-action mr-2" />
          Калькулятор
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[92vh] border-none bg-transparent p-0 shadow-none">
        <div className="h-full rounded-t-[2rem] border border-line bg-background p-4">
          <CalculatorContainer />
        </div>
      </SheetContent>
    </Sheet>
  );
}
