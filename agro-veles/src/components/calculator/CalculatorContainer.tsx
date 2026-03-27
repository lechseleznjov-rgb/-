'use client';

import { ModeSelector } from './ModeSelector';
import { PriceSection } from './PriceSection';
import { LogisticsSection } from './LogisticsSection';
import { FinanceSection } from './FinanceSection';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';

export function CalculatorContainer() {
  return (
    <Card className="h-full bg-[#161B22] border-[#30363D] overflow-hidden flex flex-col">
      <div className="p-4 border-b border-[#30363D]">
        <h2 className="text-lg font-semibold text-[#F0F6FC] mb-3">Калькулятор сделки</h2>
        <ModeSelector />
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <Accordion type="multiple" defaultValue={['prices']} className="space-y-4">
          <AccordionItem value="prices" className="border-0">
            <AccordionTrigger className="hover:no-underline py-0">
              <span className="text-sm font-medium text-[#F0F6FC]">Цены и объём</span>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <PriceSection />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="logistics" className="border-0">
            <AccordionTrigger className="hover:no-underline py-0">
              <span className="text-sm font-medium text-[#F0F6FC]">Логистика</span>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <LogisticsSection />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="finance" className="border-0">
            <AccordionTrigger className="hover:no-underline py-0">
              <span className="text-sm font-medium text-[#F0F6FC]">Финансирование</span>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <FinanceSection />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </Card>
  );
}
