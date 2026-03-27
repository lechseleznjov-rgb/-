'use client';

import { useCalculatorStore } from '@/stores';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function LogisticsSection() {
  const { distance, tariff, setInput } = useCalculatorStore();

  const logisticsCost = (distance || 0) * (tariff || 0);

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-[#F0F6FC]">Логистика</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[#8B949E] text-sm">Расстояние, км</Label>
          <Input
            type="number"
            placeholder="0"
            value={distance ?? ''}
            onChange={(e) => setInput('distance', Number(e.target.value) || null)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-[#8B949E] text-sm">Тариф, ₽/км/т</Label>
          <Input
            type="number"
            placeholder="3.5"
            value={tariff}
            onChange={(e) => setInput('tariff', Number(e.target.value) || 0)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
          />
        </div>
      </div>

      {logisticsCost > 0 && (
        <div className="flex justify-between items-center p-3 bg-[#161B22] rounded-md">
          <span className="text-sm text-[#8B949E]">Стоимость логистики:</span>
          <span className="font-mono font-semibold text-[#F0F6FC]">
            {logisticsCost.toLocaleString('ru-RU')} ₽/т
          </span>
        </div>
      )}
    </div>
  );
}
