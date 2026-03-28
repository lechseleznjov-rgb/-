// ============================================
// AGRO VELES — CODE EXAMPLES
// Готовые компоненты для быстрого старта
// ============================================

// --------------------------------------------
// 1. TYPES
// --------------------------------------------

// types/enums.ts
export enum UserMode {
  TRADER = 'trader',
  AGENT = 'agent',
}

export enum TaxMode {
  OSNO = 'osno',
  USN = 'usn',
}

export enum OrderType {
  OFFER = 'offer',
  REQUEST = 'request',
}

export enum OrderStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  CLOSED = 'closed',
  CANCELLED = 'cancelled',
}

export enum CropType {
  WHEAT = 'wheat',
  CORN = 'corn',
  BARLEY = 'barley',
  SUNFLOWER = 'sunflower',
  SOYBEAN = 'soybean',
  RAPESEED = 'rapeseed',
  PEAS = 'peas',
  OATS = 'oats',
}

// types/calculator.types.ts
export interface CalculatorInputs {
  mode: UserMode;
  taxMode: TaxMode;
  sellerPrice: number | null;
  sellerPriceWithVAT: boolean;
  buyerPrice: number | null;
  buyerPriceWithVAT: boolean;
  otherCosts: number | null;
  otherCostsWithVAT: boolean;
  volume: number | null;
  distance: number | null;
  tariff: number;
  paymentDays: number;
  financingRate: number;
  useAgrovelesLogistics: boolean;
  proposeAgroveles: boolean;
}

export interface CalculationResults {
  marginPerTon: number;
  totalMargin: number;
  marginPercent: number;
  financingCost: number;
  grossMargin: number;
  vatPayable: number;
  logisticsCost: number;
}

// types/order.types.ts
export interface Order {
  id: string;
  type: OrderType;
  status: OrderStatus;
  crop: CropType;
  cropName: string;
  quality: string;
  volume: number;
  price: number;
  priceWithVAT: boolean;
  region: string;
  city: string;
  basis: string;
  deliveryWindow: string;
  paymentTerms: string;
  logistics: string;
  author: string;
  company: string;
  createdAt: string;
  updatedAt: string;
  priority: 'high' | 'medium' | 'low';
  comments: string;
}

// --------------------------------------------
// 2. ZUSTAND STORES
// --------------------------------------------

// stores/calculator.store.ts
'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CalculatorInputs, CalculationResults } from '@/types';

interface CalculatorStore {
  inputs: CalculatorInputs;
  results: CalculationResults | null;
  setInput: <K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) => void;
  setResults: (results: CalculationResults) => void;
  reset: () => void;
}

const initialInputs: CalculatorInputs = {
  mode: UserMode.TRADER,
  taxMode: TaxMode.OSNO,
  sellerPrice: null,
  sellerPriceWithVAT: true,
  buyerPrice: null,
  buyerPriceWithVAT: true,
  otherCosts: null,
  otherCostsWithVAT: true,
  volume: null,
  distance: null,
  tariff: 3.5,
  paymentDays: 0,
  financingRate: 18,
  useAgrovelesLogistics: false,
  proposeAgroveles: false,
};

export const useCalculatorStore = create<CalculatorStore>()(
  persist(
    (set) => ({
      inputs: initialInputs,
      results: null,
      setInput: (key, value) =>
        set((state) => ({
          inputs: { ...state.inputs, [key]: value },
        })),
      setResults: (results) => set({ results }),
      reset: () => set({ inputs: initialInputs, results: null }),
    }),
    {
      name: 'calculator-storage',
    }
  )
);

// stores/orderbook.store.ts
'use client';

import { create } from 'zustand';
import { Order, OrderType, OrderFilters } from '@/types';

interface OrderBookStore {
  offers: Order[];
  requests: Order[];
  filters: OrderFilters;
  sort: { field: string; direction: 'asc' | 'desc' };
  isLoading: boolean;
  setFilter: (filter: Partial<OrderFilters>) => void;
  setSort: (sort: { field: string; direction: 'asc' | 'desc' }) => void;
  setOffers: (offers: Order[]) => void;
  setRequests: (requests: Order[]) => void;
}

export const useOrderBookStore = create<OrderBookStore>((set) => ({
  offers: [],
  requests: [],
  filters: {},
  sort: { field: 'createdAt', direction: 'desc' },
  isLoading: false,
  setFilter: (filter) =>
    set((state) => ({
      filters: { ...state.filters, ...filter },
    })),
  setSort: (sort) => set({ sort }),
  setOffers: (offers) => set({ offers }),
  setRequests: (requests) => set({ requests }),
}));

// --------------------------------------------
// 3. COMPONENTS
// --------------------------------------------

// components/calculator/ModeSelector.tsx
'use client';

import { UserMode } from '@/types';
import { useCalculatorStore } from '@/stores/calculator.store';
import { Button } from '@/components/ui/button';

export function ModeSelector() {
  const { inputs, setInput } = useCalculatorStore();

  return (
    <div className="flex gap-2 p-1 bg-[#161B22] rounded-lg">
      <Button
        variant={inputs.mode === UserMode.TRADER ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setInput('mode', UserMode.TRADER)}
        className={inputs.mode === UserMode.TRADER ? 'bg-[#2EA043] hover:bg-[#238636]' : ''}
      >
        Трейдер
      </Button>
      <Button
        variant={inputs.mode === UserMode.AGENT ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setInput('mode', UserMode.AGENT)}
        className={inputs.mode === UserMode.AGENT ? 'bg-[#2EA043] hover:bg-[#238636]' : ''}
      >
        Агент
      </Button>
    </div>
  );
}

// components/calculator/TaxSelector.tsx
'use client';

import { TaxMode } from '@/types';
import { useCalculatorStore } from '@/stores/calculator.store';
import { Button } from '@/components/ui/button';

export function TaxSelector() {
  const { inputs, setInput } = useCalculatorStore();

  if (!inputs.sellerPriceWithVAT) return null;

  return (
    <div className="flex gap-2">
      <Button
        variant={inputs.taxMode === TaxMode.OSNO ? 'default' : 'outline'}
        size="sm"
        onClick={() => setInput('taxMode', TaxMode.OSNO)}
        className={inputs.taxMode === TaxMode.OSNO ? 'bg-[#2EA043]' : 'border-[#30363D]'}
      >
        ОСНО
      </Button>
      <Button
        variant={inputs.taxMode === TaxMode.USN ? 'default' : 'outline'}
        size="sm"
        onClick={() => setInput('taxMode', TaxMode.USN)}
        className={inputs.taxMode === TaxMode.USN ? 'bg-[#2EA043]' : 'border-[#30363D]'}
      >
        УСН
      </Button>
    </div>
  );
}

// components/calculator/PriceSection.tsx
'use client';

import { useCalculatorStore } from '@/stores/calculator.store';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TaxSelector } from './TaxSelector';

export function PriceSection() {
  const { inputs, setInput } = useCalculatorStore();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[#F0F6FC]">Цены</h3>
      
      {/* Seller Price */}
      <div className="space-y-2">
        <Label className="text-[#8B949E]">Продавец, ₽/т</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="0"
            value={inputs.sellerPrice ?? ''}
            onChange={(e) => setInput('sellerPrice', Number(e.target.value) || null)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
          />
          <div className="flex gap-1">
            <button
              onClick={() => setInput('sellerPriceWithVAT', true)}
              className={`px-3 py-2 rounded text-sm ${
                inputs.sellerPriceWithVAT 
                  ? 'bg-[#2EA043] text-white' 
                  : 'bg-[#21262D] text-[#8B949E]'
              }`}
            >
              с НДС
            </button>
            <button
              onClick={() => setInput('sellerPriceWithVAT', false)}
              className={`px-3 py-2 rounded text-sm ${
                !inputs.sellerPriceWithVAT 
                  ? 'bg-[#2EA043] text-white' 
                  : 'bg-[#21262D] text-[#8B949E]'
              }`}
            >
              без НДС
            </button>
          </div>
        </div>
        <TaxSelector />
      </div>

      {/* Buyer Price */}
      <div className="space-y-2">
        <Label className="text-[#8B949E]">Покупатель, ₽/т</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="0"
            value={inputs.buyerPrice ?? ''}
            onChange={(e) => setInput('buyerPrice', Number(e.target.value) || null)}
            className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
          />
          <div className="flex gap-1">
            <button
              onClick={() => setInput('buyerPriceWithVAT', true)}
              className={`px-3 py-2 rounded text-sm ${
                inputs.buyerPriceWithVAT 
                  ? 'bg-[#2EA043] text-white' 
                  : 'bg-[#21262D] text-[#8B949E]'
              }`}
            >
              с НДС
            </button>
            <button
              onClick={() => setInput('buyerPriceWithVAT', false)}
              className={`px-3 py-2 rounded text-sm ${
                !inputs.buyerPriceWithVAT 
                  ? 'bg-[#2EA043] text-white' 
                  : 'bg-[#21262D] text-[#8B949E]'
              }`}
            >
              без НДС
            </button>
          </div>
        </div>
      </div>

      {/* Volume */}
      <div className="space-y-2">
        <Label className="text-[#8B949E]">Объём, тонн</Label>
        <Input
          type="number"
          placeholder="0"
          value={inputs.volume ?? ''}
          onChange={(e) => setInput('volume', Number(e.target.value) || null)}
          className="bg-[#0D1117] border-[#30363D] text-[#F0F6FC] font-mono"
        />
        <div className="flex gap-2">
          {[100, 500, 1000].map((v) => (
            <button
              key={v}
              onClick={() => setInput('volume', v)}
              className="px-3 py-1 text-xs bg-[#21262D] text-[#8B949E] rounded hover:bg-[#2D333B]"
            >
              {v} т
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// components/orderbook/OrderCard.tsx
'use client';

import { Order } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calculator } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  onCalculate: (order: Order) => void;
}

export function OrderCard({ order, onCalculate }: OrderCardProps) {
  const statusColors = {
    active: 'bg-[#3FB950]/15 text-[#3FB950] border-[#3FB950]/40',
    pending: 'bg-[#D29922]/15 text-[#D29922] border-[#D29922]/40',
    closed: 'bg-[#8B949E]/15 text-[#8B949E] border-[#8B949E]/40',
    cancelled: 'bg-[#F85149]/15 text-[#F85149] border-[#F85149]/40',
  };

  const priorityDots = {
    high: '🔴',
    medium: '🟡',
    low: '🟢',
  };

  return (
    <div className="p-4 bg-[#21262D] border border-[#30363D] rounded-lg hover:border-[#3FB950] transition-colors">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <span>{priorityDots[order.priority]}</span>
          <h4 className="font-semibold text-[#F0F6FC]">{order.cropName}</h4>
          <Badge variant="outline" className={statusColors[order.status]}>
            {order.quality}
          </Badge>
        </div>
        <Button
          size="sm"
          onClick={() => onCalculate(order)}
          className="bg-[#2EA043] hover:bg-[#238636]"
        >
          <Calculator className="w-4 h-4 mr-1" />
          Рассчитать
        </Button>
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-sm text-[#8B949E]">
          {order.type === 'offer' ? 'ПРОДАЁМ' : 'ПОКУПАЕМ'}
        </span>
        <span className="text-xl font-bold font-mono text-[#F0F6FC]">
          {order.price.toLocaleString('ru-RU')}
        </span>
        <span className="text-sm text-[#8B949E]">₽/т</span>
        <Badge variant="outline" className="text-xs">
          {order.priceWithVAT ? 'с НДС' : 'без НДС'}
        </Badge>
      </div>

      <div className="flex items-center gap-2 text-sm text-[#8B949E]">
        <span>{order.region}</span>
        <span>•</span>
        <span>{order.volume.toLocaleString('ru-RU')} т</span>
        <span>•</span>
        <span>{order.city}</span>
      </div>

      <div className="flex items-center gap-2 mt-3">
        <Badge variant="secondary" className="bg-[#E3B341]/15 text-[#E3B341]">
          Зерно
        </Badge>
        <Badge variant="outline" className={statusColors[order.status]}>
          {order.status === 'active' ? 'Активно' : order.status}
        </Badge>
        <span className="text-xs text-[#6E7681] ml-auto">
          {new Date(order.createdAt).toLocaleDateString('ru-RU')}
        </span>
      </div>
    </div>
  );
}

// --------------------------------------------
// 4. HOOKS
// --------------------------------------------

// hooks/useDebounce.ts
'use client';

import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// hooks/useMediaQuery.ts
'use client';

import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

// --------------------------------------------
// 5. UTILS
// --------------------------------------------

// lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format currency
export function formatCurrency(value: number): string {
  return value.toLocaleString('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

// Format number
export function formatNumber(value: number): string {
  return value.toLocaleString('ru-RU');
}

// Format percent
export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}
