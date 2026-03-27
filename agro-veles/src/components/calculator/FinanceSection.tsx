'use client';

import { useCalculatorStore } from '@/stores';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function FinanceSection() {
  const { paymentDays, financingRate, setInput } = useCalculatorStore();

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-[#F0F6FC]">Финансирование</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[#8B949E] text-sm">Постоплата, дней</Label>
          <Input
            type="number"
            placeholder="0"
            value={paymentDays}
            onChange={(e) => setInput('paymentDays', Number(e.target.value) || 0)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-[#8B949E] text-sm">Ставка, % годовых</Label>
          <Input
            type="number"
            placeholder="18"
            value={financingRate}
            onChange={(e) => setInput('financingRate', Number(e.target.value) || 0)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
          />
        </div>
      </div>

      <div className="flex gap-2">
        {[0, 14, 21, 30].map((days) => (
          <button
            key={days}
            onClick={() => setInput('paymentDays', days)}
            className={`px-3 py-1 text-xs rounded transition-colors ${
              paymentDays === days
                ? 'bg-brand-500 text-white'
                : 'bg-[#21262D] text-[#8B949E] hover:bg-[#2D333B]'
            }`}
          >
            {days === 0 ? 'Предоплата' : `${days} дн`}
          </button>
        ))}
      </div>
    </div>
  );
}
