'use client';

import { Header } from '@/components/shared';
import { CalculatorContainer, ResultsPanel } from '@/components/calculator';
import { OrderBook } from '@/components/orderbook';
import { MobileCalculator } from '@/components/shared/MobileCalculator';

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-[#0D1117]">
      <Header />
      
      <main className="flex-1 overflow-hidden">
        <div className="h-full max-w-[1920px] mx-auto flex">
          {/* Calculator Panel - Fixed width on desktop, hidden on mobile */}
          <div className="hidden lg:block w-[520px] h-full p-4 pb-20">
            <CalculatorContainer />
          </div>

          {/* Order Book Panel - Flexible width */}
          <div className="flex-1 h-full p-4 pb-20 lg:border-l border-[#30363D]">
            <OrderBook />
          </div>
        </div>
      </main>

      {/* Mobile Calculator Button */}
      <MobileCalculator />

      {/* Results Bar - Fixed at bottom */}
      <ResultsPanel />
    </div>
  );
}
