# AGRO VELES - Code Examples

## Key Implementation Examples

---

## 1. Calculator Components

### CalculatorContainer.tsx

```typescript
// components/calculator/CalculatorContainer.tsx
'use client';

import { Suspense } from 'react';
import { useCalculatorStore } from '@/stores/calculator.store';
import { ModeSelector } from './ModeSelector';
import { TaxSelector } from './TaxSelector';
import { CalculatorForm } from './CalculatorForm';
import { ResultsPanel } from './ResultsPanel';
import { CalculatorSkeleton } from '@/components/skeletons';

export function CalculatorContainer() {
  const { mode, taxMode, results } = useCalculatorStore();

  return (
    <div className="flex flex-col h-full bg-card rounded-xl border shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-semibold">Калькулятор сделки</h2>
        <div className="flex gap-2">
          <ModeSelector value={mode} />
          <TaxSelector value={taxMode} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        <Suspense fallback={<CalculatorSkeleton />}>
          <div className="space-y-6">
            <CalculatorForm />
            {results && <ResultsPanel results={results} />}
          </div>
        </Suspense>
      </div>
    </div>
  );
}
```

### CalculatorForm.tsx

```typescript
// components/calculator/CalculatorForm.tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { calculatorSchema, type CalculatorSchema } from '@/lib/validations/calculator.schema';
import { useCalculatorStore } from '@/stores/calculator.store';
import { Form } from '@/components/ui/form';
import { PriceSection } from './PriceSection';
import { LogisticsSection } from './LogisticsSection';
import { FinanceSection } from './FinanceSection';

export function CalculatorForm() {
  const { 
    priceWithVAT, 
    priceWithoutVAT, 
    distance, 
    tariff, 
    paymentDays, 
    financingRate,
    setPrice,
    setLogistics,
    setFinance 
  } = useCalculatorStore();

  const form = useForm<CalculatorSchema>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: {
      priceWithVAT: priceWithVAT ?? undefined,
      priceWithoutVAT: priceWithoutVAT ?? undefined,
      distance: distance ?? undefined,
      tariff: tariff ?? undefined,
      paymentDays,
      financingRate,
    },
    mode: 'onChange',
  });

  // Sync form changes to store
  useEffect(() => {
    const subscription = form.watch((values) => {
      if (values.priceWithVAT !== undefined) {
        setPrice('with', values.priceWithVAT ?? null);
      }
      if (values.distance !== undefined && values.tariff !== undefined) {
        setLogistics(values.distance ?? null, values.tariff ?? null);
      }
      if (values.paymentDays !== undefined && values.financingRate !== undefined) {
        setFinance(values.paymentDays, values.financingRate);
      }
    });
    return () => subscription.unsubscribe();
  }, [form, setPrice, setLogistics, setFinance]);

  return (
    <Form {...form}>
      <form className="space-y-6">
        <PriceSection control={form.control} />
        <LogisticsSection control={form.control} />
        <FinanceSection control={form.control} />
      </form>
    </Form>
  );
}
```

### PriceSection.tsx

```typescript
// components/calculator/PriceSection.tsx
'use client';

import { Control } from 'react-hook-form';
import { CalculatorSchema } from '@/lib/validations/calculator.schema';
import { useCalculatorStore } from '@/stores/calculator.store';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { CurrencyInput } from '@/components/shared/forms/CurrencyInput';
import { Badge } from '@/components/ui/badge';

interface PriceSectionProps {
  control: Control<CalculatorSchema>;
}

export function PriceSection({ control }: PriceSectionProps) {
  const { taxMode } = useCalculatorStore();
  const vatRate = taxMode === 'osno' ? 0.2 : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Цена</h3>
        <Badge variant="secondary">НДС: {vatRate > 0 ? '20%' : '0%'}</Badge>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <FormField
          control={control}
          name="priceWithVAT"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Цена с НДС</FormLabel>
              <FormControl>
                <CurrencyInput
                  {...field}
                  placeholder="0.00"
                  symbol="₽"
                  onChange={(value) => field.onChange(value)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="priceWithoutVAT"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Цена без НДС</FormLabel>
              <FormControl>
                <CurrencyInput
                  {...field}
                  placeholder="0.00"
                  symbol="₽"
                  onChange={(value) => field.onChange(value)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
```

### ResultsPanel.tsx

```typescript
// components/calculator/ResultsPanel.tsx
'use client';

import { memo } from 'react';
import { CalculationResults } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ResultsPanelProps {
  results: CalculationResults;
}

export const ResultsPanel = memo(function ResultsPanel({ results }: ResultsPanelProps) {
  const { grossProfit, netProfit, margin, marginPerTon, breakdown } = results;
  
  const isProfitable = netProfit > 0;
  const TrendIcon = isProfitable ? TrendingUp : netProfit < 0 ? TrendingDown : Minus;
  const trendColor = isProfitable ? 'text-green-500' : netProfit < 0 ? 'text-red-500' : 'text-gray-500';

  return (
    <Card className="bg-muted/50">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <TrendIcon className={trendColor} size={20} />
          Результаты расчёта
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Main metrics */}
        <div className="grid grid-cols-3 gap-4">
          <ResultMetric 
            label="Валовая прибыль" 
            value={grossProfit} 
            type="currency" 
          />
          <ResultMetric 
            label="Чистая прибыль" 
            value={netProfit} 
            type="currency"
            highlight={isProfitable ? 'positive' : 'negative'}
          />
          <ResultMetric 
            label="Маржа" 
            value={margin} 
            type="percent" 
          />
        </div>

        {/* Breakdown */}
        <div className="pt-4 border-t">
          <h4 className="text-sm font-medium mb-2">Детализация</h4>
          <div className="space-y-1 text-sm">
            <BreakdownRow label="Выручка" value={breakdown.revenue} />
            <BreakdownRow label="НДС" value={-breakdown.vat} negative />
            <BreakdownRow label="Логистика" value={-breakdown.logistics} negative />
            <BreakdownRow label="Финансирование" value={-breakdown.financing} negative />
            <BreakdownRow label="Итого расходы" value={-breakdown.totalCosts} negative className="font-medium" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

interface ResultMetricProps {
  label: string;
  value: number;
  type: 'currency' | 'percent';
  highlight?: 'positive' | 'negative';
}

function ResultMetric({ label, value, type, highlight }: ResultMetricProps) {
  const formatted = type === 'currency' ? formatCurrency(value) : formatPercent(value);
  const colorClass = highlight === 'positive' ? 'text-green-600' : highlight === 'negative' ? 'text-red-600' : '';
  
  return (
    <div className="text-center">
      <div className={`text-2xl font-bold ${colorClass}`}>{formatted}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

interface BreakdownRowProps {
  label: string;
  value: number;
  negative?: boolean;
  className?: string;
}

function BreakdownRow({ label, value, negative, className }: BreakdownRowProps) {
  return (
    <div className={`flex justify-between ${className}`}>
      <span className="text-muted-foreground">{label}</span>
      <span className={negative ? 'text-red-500' : ''}>{formatCurrency(value)}</span>
    </div>
  );
}
```

---

## 2. OrderBook Components

### OrderBookContainer.tsx

```typescript
// components/orderbook/OrderBookContainer.tsx
'use client';

import { useState } from 'react';
import { OrderBook } from './OrderBook';
import { OrderType } from '@/types/enums';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function OrderBookContainer() {
  const [activeTab, setActiveTab] = useState<'offers' | 'requests'>('offers');

  return (
    <div className="flex flex-col h-full bg-card rounded-xl border shadow-sm">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'offers' | 'requests')}>
        <div className="flex items-center justify-between p-4 border-b">
          <TabsList>
            <TabsTrigger value="offers">Наши предложения</TabsTrigger>
            <TabsTrigger value="requests">Наши запросы</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="offers" className="m-0">
          <OrderBook type={OrderType.OFFER} />
        </TabsContent>
        
        <TabsContent value="requests" className="m-0">
          <OrderBook type={OrderType.REQUEST} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

### OrderBook.tsx

```typescript
// components/orderbook/OrderBook.tsx
'use client';

import { useCallback } from 'react';
import { useOrders } from '@/lib/api/queries';
import { useOrderBookStore } from '@/stores/orderbook.store';
import { useCalculatorStore } from '@/stores/calculator.store';
import { OrderType, Order } from '@/types';
import { OrderBookHeader } from './OrderBookHeader';
import { OrderFilters } from './OrderFilters';
import { OrderSearch } from './OrderSearch';
import { OrderSort } from './OrderSort';
import { OrderList } from './OrderList';
import { LoadingSpinner } from '@/components/shared/feedback/LoadingSpinner';
import { EmptyState } from '@/components/shared/feedback/EmptyState';

interface OrderBookProps {
  type: OrderType;
}

export function OrderBook({ type }: OrderBookProps) {
  const { filters, sort, search, setFilters, setSort, setSearch } = useOrderBookStore();
  const { setPrice, setLogistics, calculate } = useCalculatorStore();

  const { data: orders, isLoading, error } = useOrders(type, { ...filters, sort, search });

  const handleOrderSelect = useCallback((order: Order) => {
    // Copy order data to calculator
    setPrice('with', order.price);
    if (order.logistics) {
      setLogistics(order.logistics.distance, order.logistics.tariff);
    }
    calculate();
  }, [setPrice, setLogistics, calculate]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        title="Ошибка загрузки"
        description="Не удалось загрузить данные. Попробуйте позже."
        variant="error"
      />
    );
  }

  if (!orders?.length) {
    return (
      <EmptyState
        title="Нет данных"
        description="По вашему запросу ничего не найдено"
        variant="empty"
      />
    );
  }

  return (
    <div className="flex flex-col h-full">
      <OrderBookHeader 
        type={type} 
        count={orders.length} 
        totalVolume={orders.reduce((sum, o) => sum + o.volume, 0)} 
      />
      
      <div className="p-4 space-y-3 border-b">
        <OrderSearch value={search} onChange={setSearch} />
        <div className="flex gap-2">
          <OrderFilters filters={filters} onChange={setFilters} />
          <OrderSort sort={sort} onChange={setSort} />
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <OrderList orders={orders} onSelect={handleOrderSelect} />
      </div>
    </div>
  );
}
```

### OrderCard.tsx

```typescript
// components/orderbook/OrderCard.tsx
'use client';

import { memo } from 'react';
import { Order, OrderStatus } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatDate, formatVolume } from '@/lib/utils';
import { MapPin, Calendar, User, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OrderCardProps {
  order: Order;
  onSelect: (order: Order) => void;
  isSelected?: boolean;
}

export const OrderCard = memo(function OrderCard({ 
  order, 
  onSelect, 
  isSelected = false 
}: OrderCardProps) {
  const statusColors: Record<OrderStatus, string> = {
    [OrderStatus.ACTIVE]: 'bg-green-500',
    [OrderStatus.PENDING]: 'bg-yellow-500',
    [OrderStatus.CLOSED]: 'bg-gray-500',
    [OrderStatus.CANCELLED]: 'bg-red-500',
  };

  return (
    <Card 
      className={cn(
        'cursor-pointer transition-all hover:shadow-md',
        isSelected && 'ring-2 ring-primary'
      )}
      onClick={() => onSelect(order)}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${statusColors[order.status]}`} />
            <span className="text-sm font-medium">#{order.id}</span>
          </div>
          <Badge variant="outline">{order.crop}</Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {/* Main info */}
        <div className="flex justify-between items-baseline">
          <div>
            <div className="text-2xl font-bold">{formatCurrency(order.price)}</div>
            <div className="text-xs text-muted-foreground">за тонну</div>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold">{formatVolume(order.volume)}</div>
            <div className="text-xs text-muted-foreground">тонн</div>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin size={14} />
            <span>{order.region}, {order.district}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span>{formatDate(order.createdAt)}</span>
          </div>
          <div className="flex items-center gap-2">
            <User size={14} />
            <span>{order.owner.company}</span>
          </div>
        </div>

        {/* Action */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(order);
          }}
        >
          В калькулятор
          <ArrowRight size={14} className="ml-1" />
        </Button>
      </CardContent>
    </Card>
  );
}, (prev, next) => {
  return prev.order.id === next.order.id && prev.isSelected === next.isSelected;
});
```

---

## 3. Shared Components

### CurrencyInput.tsx

```typescript
// components/shared/forms/CurrencyInput.tsx
'use client';

import { forwardRef, useState, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface CurrencyInputProps {
  value?: number;
  onChange?: (value: number | undefined) => void;
  placeholder?: string;
  symbol?: string;
  className?: string;
  disabled?: boolean;
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ value, onChange, placeholder = '0.00', symbol = '₽', className, disabled }, ref) => {
    const [displayValue, setDisplayValue] = useState(
      value !== undefined ? formatCurrencyInput(value) : ''
    );

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value.replace(/[^\d.]/g, '');
      const numericValue = parseFloat(rawValue);
      
      setDisplayValue(rawValue);
      onChange?.(isNaN(numericValue) ? undefined : numericValue);
    }, [onChange]);

    const handleBlur = useCallback(() => {
      if (value !== undefined) {
        setDisplayValue(formatCurrencyInput(value));
      }
    }, [value]);

    return (
      <div className="relative">
        <Input
          ref={ref}
          type="text"
          inputMode="decimal"
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={cn('pr-8', className)}
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
          {symbol}
        </span>
      </div>
    );
  }
);

CurrencyInput.displayName = 'CurrencyInput';

function formatCurrencyInput(value: number): string {
  return value.toLocaleString('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
```

### SplitLayout.tsx

```typescript
// components/shared/layout/SplitLayout.tsx
'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SplitLayoutProps {
  left: ReactNode;
  right: ReactNode;
  className?: string;
  leftWidth?: string;
  rightWidth?: string;
}

export function SplitLayout({ 
  left, 
  right, 
  className,
  leftWidth = '50%',
  rightWidth = '50%'
}: SplitLayoutProps) {
  return (
    <div className={cn('flex h-full gap-4', className)}>
      <div 
        className="h-full overflow-hidden"
        style={{ width: leftWidth }}
      >
        {left}
      </div>
      <div 
        className="h-full overflow-hidden"
        style={{ width: rightWidth }}
      >
        {right}
      </div>
    </div>
  );
}
```

---

## 4. Custom Hooks

### useCalculator.ts

```typescript
// components/calculator/hooks/useCalculator.ts
import { useCallback } from 'react';
import { useCalculatorStore } from '@/stores/calculator.store';

export function useCalculator() {
  const store = useCalculatorStore();

  const updatePriceWithSync = useCallback((type: 'with' | 'without', value: number | null) => {
    store.setPrice(type, value);
  }, [store]);

  const resetCalculator = useCallback(() => {
    store.reset();
  }, [store]);

  const exportCalculation = useCallback(() => {
    if (!store.results) return null;
    
    return {
      inputs: {
        mode: store.mode,
        taxMode: store.taxMode,
        priceWithVAT: store.priceWithVAT,
        priceWithoutVAT: store.priceWithoutVAT,
        distance: store.distance,
        tariff: store.tariff,
        paymentDays: store.paymentDays,
        financingRate: store.financingRate,
      },
      results: store.results,
      timestamp: new Date().toISOString(),
    };
  }, [store]);

  return {
    ...store,
    updatePriceWithSync,
    resetCalculator,
    exportCalculation,
  };
}
```

### useOrderBook.ts

```typescript
// components/orderbook/hooks/useOrderBook.ts
import { useCallback, useMemo } from 'react';
import { useOrderBookStore } from '@/stores/orderbook.store';
import { Order, OrderFilters, OrderSort } from '@/types';

export function useOrderBook(type: 'offers' | 'requests') {
  const store = useOrderBookStore();

  const filteredOrders = useMemo(() => {
    const orders = type === 'offers' ? store.offers : store.requests;
    
    return orders.filter((order) => {
      // Apply filters
      if (store.filters.crop?.length && !store.filters.crop.includes(order.crop)) {
        return false;
      }
      if (store.filters.region?.length && !store.filters.region.includes(order.region)) {
        return false;
      }
      if (store.filters.minVolume && order.volume < store.filters.minVolume) {
        return false;
      }
      if (store.filters.maxVolume && order.volume > store.filters.maxVolume) {
        return false;
      }
      if (store.filters.minPrice && order.price < store.filters.minPrice) {
        return false;
      }
      if (store.filters.maxPrice && order.price > store.filters.maxPrice) {
        return false;
      }
      
      // Apply search
      if (store.search) {
        const searchLower = store.search.toLowerCase();
        const matches = 
          order.id.toLowerCase().includes(searchLower) ||
          order.owner.company.toLowerCase().includes(searchLower) ||
          order.region.toLowerCase().includes(searchLower);
        if (!matches) return false;
      }
      
      return true;
    }).sort((a, b) => {
      // Apply sort
      const { field, direction } = store.sort;
      const multiplier = direction === 'asc' ? 1 : -1;
      
      switch (field) {
        case 'price':
          return (a.price - b.price) * multiplier;
        case 'volume':
          return (a.volume - b.volume) * multiplier;
        case 'date':
          return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * multiplier;
        default:
          return 0;
      }
    });
  }, [type, store.offers, store.requests, store.filters, store.sort, store.search]);

  const updateFilters = useCallback((filters: Partial<OrderFilters>) => {
    store.setFilters({ ...store.filters, ...filters });
  }, [store]);

  const updateSort = useCallback((sort: OrderSort) => {
    store.setSort(sort);
  }, [store]);

  return {
    orders: filteredOrders,
    filters: store.filters,
    sort: store.sort,
    search: store.search,
    isLoading: store.isLoading,
    updateFilters,
    updateSort,
    setSearch: store.setSearch,
    fetchOrders: store.fetchOrders,
  };
}
```

---

## 5. Calculation Engine

```typescript
// lib/calculations/priceCalculator.ts
import { CalculatorInputs, CalculationResults, CalculationBreakdown } from '@/types';

const VAT_RATE = 0.2;
const DAYS_IN_YEAR = 365;

export function calculateResults(inputs: CalculatorInputs): CalculationResults | null {
  const { 
    priceWithVAT, 
    priceWithoutVAT, 
    distance, 
    tariff, 
    paymentDays, 
    financingRate,
    taxMode 
  } = inputs;

  // Validate required fields
  if (!priceWithVAT && !priceWithoutVAT) {
    return null;
  }

  // Determine base price
  const basePrice = priceWithoutVAT ?? (priceWithVAT ? priceWithVAT / (1 + VAT_RATE) : 0);
  const priceWithVatCalc = priceWithVAT ?? basePrice * (1 + VAT_RATE);
  
  // Calculate VAT
  const vatAmount = taxMode === 'osno' ? priceWithVatCalc - basePrice : 0;

  // Calculate logistics
  const logisticsCost = distance && tariff ? distance * tariff : 0;
  const logisticsCostPerTon = logisticsCost;

  // Calculate financing cost
  const financingCost = basePrice * (financingRate / 100) * (paymentDays / DAYS_IN_YEAR);
  const financingCostPerTon = financingCost;

  // Calculate totals
  const revenue = basePrice;
  const totalCosts = vatAmount + logisticsCost + financingCost;
  const grossProfit = revenue - totalCosts;
  
  // Calculate net profit (simplified tax calculation)
  const taxAmount = taxMode === 'usn' ? grossProfit * 0.15 : 0;
  const netProfit = grossProfit - taxAmount;
  
  // Calculate margin
  const margin = revenue > 0 ? (netProfit / revenue) * 100 : 0;
  const marginPerTon = netProfit;

  const breakdown: CalculationBreakdown = {
    revenue,
    vat: vatAmount,
    logistics: logisticsCost,
    financing: financingCost,
    otherCosts: taxAmount,
    totalCosts,
  };

  return {
    vatAmount,
    pricePerTon: basePrice,
    logisticsCost,
    logisticsCostPerTon,
    financingCost,
    financingCostPerTon,
    grossProfit,
    netProfit,
    margin,
    marginPerTon,
    breakdown,
  };
}
```

---

## 6. Utility Functions

```typescript
// lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Currency formatting
export function formatCurrency(value: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  }).format(value);
}

// Percentage formatting
export function formatPercent(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`;
}

// Volume formatting
export function formatVolume(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: 0,
  }).format(value);
}

// Date formatting
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
}

// DateTime formatting
export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}
```
