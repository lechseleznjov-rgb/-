'use client';

import { useCalculatorStore } from '@/stores';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TaxSelector } from './TaxSelector';

export function PriceSection() {
  const {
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

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-[#F0F6FC]">Цены и объём</h3>
      
      {/* Seller Price */}
      <div className="space-y-2">
        <Label className="text-[#8B949E] text-sm">Цена продавца, ₽/т</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="0"
            value={sellerPrice ?? ''}
            onChange={(e) => setInput('sellerPrice', Number(e.target.value) || null)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono flex-1"
          />
          <div className="flex gap-1">
            <button
              onClick={() => setInput('sellerPriceWithVAT', true)}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                sellerPriceWithVAT
                  ? 'bg-brand-500 text-white'
                  : 'bg-[#21262D] text-[#8B949E] hover:bg-[#2D333B]'
              }`}
            >
              с НДС
            </button>
            <button
              onClick={() => setInput('sellerPriceWithVAT', false)}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                !sellerPriceWithVAT
                  ? 'bg-brand-500 text-white'
                  : 'bg-[#21262D] text-[#8B949E] hover:bg-[#2D333B]'
              }`}
            >
              без НДС
            </button>
          </div>
        </div>
        <TaxSelector />
      </div>

      {/* Buyer Price - Only for Trader mode */}
      {mode === 'trader' && (
        <div className="space-y-2">
          <Label className="text-[#8B949E] text-sm">Цена покупателя, ₽/т</Label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="0"
              value={buyerPrice ?? ''}
              onChange={(e) => setInput('buyerPrice', Number(e.target.value) || null)}
              className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono flex-1"
            />
            <div className="flex gap-1">
              <button
                onClick={() => setInput('buyerPriceWithVAT', true)}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                  buyerPriceWithVAT
                    ? 'bg-brand-500 text-white'
                    : 'bg-[#21262D] text-[#8B949E] hover:bg-[#2D333B]'
                }`}
              >
                с НДС
              </button>
              <button
                onClick={() => setInput('buyerPriceWithVAT', false)}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                  !buyerPriceWithVAT
                    ? 'bg-brand-500 text-white'
                    : 'bg-[#21262D] text-[#8B949E] hover:bg-[#2D333B]'
                }`}
              >
                без НДС
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Other Costs */}
      <div className="space-y-2">
        <Label className="text-[#8B949E] text-sm">Прочие расходы, ₽/т</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="0"
            value={otherCosts ?? ''}
            onChange={(e) => setInput('otherCosts', Number(e.target.value) || null)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono flex-1"
          />
          <div className="flex gap-1">
            <button
              onClick={() => setInput('otherCostsWithVAT', true)}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                otherCostsWithVAT
                  ? 'bg-brand-500 text-white'
                  : 'bg-[#21262D] text-[#8B949E] hover:bg-[#2D333B]'
              }`}
            >
              с НДС
            </button>
            <button
              onClick={() => setInput('otherCostsWithVAT', false)}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                !otherCostsWithVAT
                  ? 'bg-brand-500 text-white'
                  : 'bg-[#21262D] text-[#8B949E] hover:bg-[#2D333B]'
              }`}
            >
              без НДС
            </button>
          </div>
        </div>
      </div>

      {/* Volume */}
      <div className="space-y-2">
        <Label className="text-[#8B949E] text-sm">Объём, тонн</Label>
        <Input
          type="number"
          placeholder="0"
          value={volume ?? ''}
          onChange={(e) => setInput('volume', Number(e.target.value) || null)}
          className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
        />
        <div className="flex gap-2">
          {[100, 500, 1000].map((v) => (
            <button
              key={v}
              onClick={() => setInput('volume', v)}
              className="px-3 py-1 text-xs bg-[#21262D] text-[#8B949E] rounded hover:bg-[#2D333B] transition-colors"
            >
              {v} т
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
