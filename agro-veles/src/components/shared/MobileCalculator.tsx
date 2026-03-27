'use client';

import { useState } from 'react';
import { CalculatorContainer } from '@/components/calculator';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Calculator, X } from 'lucide-react';

export function MobileCalculator() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button 
          className="lg:hidden fixed bottom-20 right-4 z-40 bg-brand-500 hover:bg-brand-600 rounded-full w-14 h-14 shadow-lg"
        >
          <Calculator className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[85vh] bg-[#0D1117] border-[#30363D] p-0">
        <div className="h-full pb-20">
          <CalculatorContainer />
        </div>
      </SheetContent>
    </Sheet>
  );
}
