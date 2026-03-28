# AGRO VELES - Frontend Architecture

## Premium Agro Trading Platform

---

## A. Структура папок проекта

```
agro-veles/
├── app/                                    # Next.js App Router
│   ├── (auth)/                            # Auth route group
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/                       # Main dashboard route group
│   │   ├── page.tsx                       # Main trading page
│   │   ├── layout.tsx
│   │   └── loading.tsx
│   ├── api/                               # API routes (if needed)
│   ├── layout.tsx                         # Root layout
│   ├── globals.css
│   └── page.tsx                           # Landing/redirect
├── components/                            # React components
│   ├── ui/                               # shadcn/ui components (auto-generated)
│   ├── calculator/                       # Calculator components
│   │   ├── index.ts
│   │   ├── CalculatorContainer.tsx       # Main calculator wrapper
│   │   ├── CalculatorForm.tsx            # Form with all inputs
│   │   ├── ModeSelector.tsx              # Trader/Agent mode switch
│   │   ├── TaxSelector.tsx               # OSNO/USN selector
│   │   ├── PriceSection.tsx              # Price inputs (with/without VAT)
│   │   ├── LogisticsSection.tsx          # Distance, tariff inputs
│   │   ├── FinanceSection.tsx            # Payment terms, rate
│   │   ├── ResultsPanel.tsx              # Calculation results display
│   │   └── hooks/
│   │       └── useCalculator.ts          # Calculator logic hook
│   ├── orderbook/                        # Order book components
│   │   ├── index.ts
│   │   ├── OrderBookContainer.tsx        # Both orderbooks wrapper
│   │   ├── OrderBook.tsx                 # Single orderbook component
│   │   ├── OrderBookHeader.tsx           # Title + stats
│   │   ├── OrderList.tsx                 # List of orders
│   │   ├── OrderCard.tsx                 # Single order item
│   │   ├── OrderFilters.tsx              # Filter controls
│   │   ├── OrderSearch.tsx               # Search input
│   │   ├── OrderSort.tsx                 # Sort dropdown
│   │   └── hooks/
│   │       └── useOrderBook.ts           # Orderbook logic hook
│   ├── shared/                           # Shared/reusable components
│   │   ├── index.ts
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── DataTable/
│   │   │   ├── DataTable.tsx
│   │   │   ├── DataTableHeader.tsx
│   │   │   └── DataTablePagination.tsx
│   │   ├── forms/
│   │   │   ├── FormField.tsx
│   │   │   ├── NumberInput.tsx
│   │   │   ├── CurrencyInput.tsx
│   │   │   └── SelectField.tsx
│   │   ├── feedback/
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   └── EmptyState.tsx
│   │   └── layout/
│   │       ├── SplitLayout.tsx
│   │       └── Panel.tsx
│   └── providers/                         # Context providers
│       ├── QueryProvider.tsx
│       └── ThemeProvider.tsx
├── hooks/                                 # Global custom hooks
│   ├── index.ts
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   ├── useMediaQuery.ts
│   ├── useWebSocket.ts                    # For real-time updates
│   └── useCalculation.ts                  # Shared calculation logic
├── lib/                                   # Utilities & configurations
│   ├── api/                              # API layer
│   │   ├── index.ts
│   │   ├── client.ts                     # Axios/fetch client
│   │   ├── endpoints.ts                  # API endpoints
│   │   ├── interceptors.ts               # Request/response interceptors
│   │   └── types.ts                      # API-related types
│   ├── calculations/                     # Calculation engines
│   │   ├── index.ts
│   │   ├── priceCalculator.ts            # Price calculations
│   │   ├── logisticsCalculator.ts        # Logistics calculations
│   │   ├── financeCalculator.ts          # Finance calculations
│   │   └── index.ts
│   ├── validations/                      # Zod schemas
│   │   ├── index.ts
│   │   ├── calculator.schema.ts
│   │   ├── order.schema.ts
│   │   └── common.schema.ts
│   ├── constants.ts                      # App constants
│   ├── utils.ts                          # General utilities
│   └── cn.ts                             # Tailwind merge utility
├── stores/                                # Zustand stores
│   ├── index.ts
│   ├── calculator.store.ts               # Calculator state
│   ├── orderbook.store.ts                # Orderbook state
│   ├── ui.store.ts                       # UI state (sidebar, modals)
│   ├── auth.store.ts                     # Auth state
│   └── types/                            # Store types
│       ├── calculator.types.ts
│       ├── orderbook.types.ts
│       └── index.ts
├── types/                                 # Global TypeScript types
│   ├── index.ts
│   ├── calculator.types.ts
│   ├── orderbook.types.ts
│   ├── common.types.ts
│   ├── api.types.ts
│   └── enums.ts
├── public/                                # Static assets
│   ├── images/
│   └── fonts/
├── styles/                                # Additional styles
│   └── variables.css
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## B. Архитектура компонентов

### 1. Калькулятор - Декомпозиция

```
CalculatorContainer (оркестратор)
├── ModeSelector (trader/agent)
├── TaxSelector (OSNO/USN)
├── CalculatorForm (react-hook-form)
│   ├── PriceSection
│   │   ├── PriceWithVAT input
│   │   ├── PriceWithoutVAT input
│   │   └── VAT display (auto-calculated)
│   ├── LogisticsSection
│   │   ├── Distance input
│   │   ├── Tariff input
│   │   └── Cost display
│   └── FinanceSection
│       ├── PaymentTerm select
│       ├── Rate input
│       └── Days input
└── ResultsPanel (derived state)
    ├── GrossResult
    ├── NetResult
    ├── Margin
    └── Breakdown details
```

### 2. Стаканы (Order Books) - Декомпозиция

```
OrderBookContainer
├── OrderBook (offers)
│   ├── OrderBookHeader (title + count + volume)
│   ├── OrderFilters (crop, region, quality)
│   ├── OrderSearch
│   ├── OrderSort
│   └── OrderList
│       └── OrderCard[] (virtualized)
└── OrderBook (requests)
    └── [same structure]

OrderCard
├── OrderHeader (id, date, status)
├── OrderContent (crop, volume, price)
├── OrderMeta (location, quality)
└── OrderActions (view, copy to calc)
```

### 3. Shared Components

```
shared/
├── forms/
│   ├── FormField (label + input + error)
│   ├── NumberInput (with formatting)
│   ├── CurrencyInput (₽ symbol, decimals)
│   └── SelectField (with search)
├── feedback/
│   ├── LoadingSpinner (sizes: sm, md, lg)
│   ├── ErrorBoundary (error fallback)
│   └── EmptyState (illustrated message)
├── data/
│   ├── DataTable (sortable, paginated)
│   ├── Badge (status colors)
│   └── TrendIndicator (up/down arrow)
└── layout/
    ├── SplitLayout (50/50 responsive)
    ├── Panel (card with header)
    └── ResizablePanel (drag to resize)
```

### 4. Layout Components

```
app/layout.tsx (Root)
├── ThemeProvider
├── QueryProvider
└── AuthProvider
    └── AppLayout
        ├── Header (logo, nav, user)
        ├── Sidebar (navigation)
        └── MainContent
            └── DashboardLayout
                ├── LeftPanel (calculator)
                └── RightPanel (orderbooks)
```

---

## C. State Management (Zustand)

### Store Structure

```typescript
// stores/calculator.store.ts
interface CalculatorState {
  // Form state
  mode: 'trader' | 'agent';
  taxMode: 'osno' | 'usn';
  
  // Inputs
  priceWithVAT: number | null;
  priceWithoutVAT: number | null;
  distance: number | null;
  tariff: number | null;
  paymentDays: number;
  financingRate: number;
  
  // Results (computed)
  results: CalculationResults | null;
  
  // Actions
  setMode: (mode: 'trader' | 'agent') => void;
  setTaxMode: (tax: 'osno' | 'usn') => void;
  setPrice: (type: 'with' | 'without', value: number) => void;
  calculate: () => void;
  reset: () => void;
}

// stores/orderbook.store.ts
interface OrderBookState {
  offers: Order[];
  requests: Order[];
  filters: OrderFilters;
  sort: OrderSort;
  search: string;
  isLoading: boolean;
  
  // Actions
  setFilters: (filters: OrderFilters) => void;
  setSort: (sort: OrderSort) => void;
  setSearch: (search: string) => void;
  fetchOrders: () => Promise<void>;
  selectOrder: (order: Order) => void;
}

// stores/ui.store.ts
interface UIState {
  sidebarOpen: boolean;
  activeModal: string | null;
  toastQueue: Toast[];
  
  toggleSidebar: () => void;
  openModal: (id: string) => void;
  closeModal: () => void;
  showToast: (toast: Toast) => void;
}
```

### State Distribution Strategy

| State Type | Location | Example |
|------------|----------|---------|
| Global App | Zustand store | auth, theme, sidebar |
| Feature | Zustand store | calculator inputs, orderbook filters |
| Form Local | React Hook Form | field values, validation |
| UI Local | useState | accordion open, hover state |
| Derived | useMemo | calculated results, filtered lists |
| Server | React Query | API data, caching |

### Синхронизация Калькулятор ↔ Стаканы

```typescript
// При выборе ордера из стакана
const handleOrderSelect = (order: Order) => {
  // 1. Заполняем калькулятор данными из ордера
  calculatorStore.setPrice('with', order.price);
  calculatorStore.setDistance(order.logistics?.distance);
  
  // 2. Автоматически пересчитываем
  calculatorStore.calculate();
  
  // 3. Показываем уведомление
  uiStore.showToast({ 
    type: 'success', 
    message: 'Данные ордера загружены в калькулятор' 
  });
};
```

---

## D. Data Flow

### 1. Calculator Data Flow

```
User Input → React Hook Form → Zustand Store → Calculation Engine → Results
                ↓                      ↓
         Validation (Zod)      Persist to localStorage
```

### 2. OrderBook Data Flow

```
Initial Load → React Query → API → Cache → Display
                    ↓
Real-time Updates → WebSocket → Zustand → Re-render
                    ↓
Filter/Sort → Local State → Derived List → Virtualized Display
```

### 3. Real-time Architecture (WebSocket)

```typescript
// hooks/useWebSocket.ts
export const useOrderBookWebSocket = () => {
  const { updateOrder, addOrder, removeOrder } = useOrderBookStore();
  
  useEffect(() => {
    const ws = new WebSocket(WS_URL);
    
    ws.onmessage = (event) => {
      const message: WSMessage = JSON.parse(event.data);
      
      switch (message.type) {
        case 'ORDER_UPDATED':
          updateOrder(message.payload);
          break;
        case 'ORDER_CREATED':
          addOrder(message.payload);
          break;
        case 'ORDER_DELETED':
          removeOrder(message.payload.id);
          break;
      }
    };
    
    return () => ws.close();
  }, []);
};
```

---

## E. API Layer

### Structure

```
lib/api/
├── client.ts          # Configured axios instance
├── endpoints.ts       # All API endpoints
├── interceptors.ts    # Auth, error handling
├── queries.ts         # React Query hooks
└── types.ts           # API types
```

### Client Configuration

```typescript
// lib/api/client.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### React Query Integration

```typescript
// lib/api/queries.ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient } from './client';
import { endpoints } from './endpoints';

// OrderBook queries
export const useOrders = (type: 'offers' | 'requests', filters: OrderFilters) => {
  return useQuery({
    queryKey: ['orders', type, filters],
    queryFn: () => apiClient.get(endpoints.orders[type], { params: filters }),
    staleTime: 30000, // 30 seconds
    refetchInterval: 60000, // 1 minute polling
  });
};

// Calculator mutations
export const useSaveCalculation = () => {
  return useMutation({
    mutationFn: (data: CalculationData) => 
      apiClient.post(endpoints.calculations.save, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['calculations'] });
    },
  });
};
```

### Error Handling Strategy

```typescript
// types/api.types.ts
interface ApiError {
  code: string;
  message: string;
  field?: string;
  details?: Record<string, string[]>;
}

// lib/api/errorHandler.ts
export const handleApiError = (error: AxiosError<ApiError>) => {
  if (error.response) {
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        // Validation errors - show field errors
        return { type: 'validation', errors: data.details };
      case 401:
        // Auth error - redirect to login
        return { type: 'auth', message: 'Сессия истекла' };
      case 403:
        return { type: 'forbidden', message: 'Нет доступа' };
      case 404:
        return { type: 'notfound', message: 'Данные не найдены' };
      default:
        return { type: 'unknown', message: 'Произошла ошибка' };
    }
  }
  
  return { type: 'network', message: 'Ошибка соединения' };
};
```

---

## F. TypeScript Types

### Enums

```typescript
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
}

export enum QualityGrade {
  GRADE_1 = '1',
  GRADE_2 = '2',
  GRADE_3 = '3',
  FEED = 'feed',
}
```

### Core Types

```typescript
// types/calculator.types.ts
export interface CalculatorInputs {
  mode: UserMode;
  taxMode: TaxMode;
  priceWithVAT: number | null;
  priceWithoutVAT: number | null;
  distance: number | null;
  tariff: number | null;
  paymentDays: number;
  financingRate: number;
}

export interface CalculationResults {
  // Price calculations
  vatAmount: number;
  pricePerTon: number;
  
  // Logistics
  logisticsCost: number;
  logisticsCostPerTon: number;
  
  // Finance
  financingCost: number;
  financingCostPerTon: number;
  
  // Totals
  grossProfit: number;
  netProfit: number;
  margin: number; // percentage
  marginPerTon: number;
  
  // Breakdown
  breakdown: CalculationBreakdown;
}

export interface CalculationBreakdown {
  revenue: number;
  vat: number;
  logistics: number;
  financing: number;
  otherCosts: number;
  totalCosts: number;
}
```

```typescript
// types/orderbook.types.ts
export interface Order {
  id: string;
  type: OrderType;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  
  // Product info
  crop: CropType;
  volume: number; // in tons
  quality: QualityGrade;
  
  // Pricing
  price: number; // per ton
  priceType: 'with_vat' | 'without_vat';
  currency: 'RUB';
  
  // Location
  region: string;
  district: string;
  deliveryTerms: 'exw' | 'fca' | 'cpt' | 'cif';
  
  // Logistics
  logistics?: {
    distance: number;
    tariff: number;
    estimatedCost: number;
  };
  
  // Contact
  owner: {
    id: string;
    name: string;
    company: string;
    phone: string;
  };
  
  // Additional
  notes?: string;
  expiresAt?: string;
}

export interface OrderFilters {
  crop?: CropType[];
  region?: string[];
  quality?: QualityGrade[];
  minVolume?: number;
  maxVolume?: number;
  minPrice?: number;
  maxPrice?: number;
  dateFrom?: string;
  dateTo?: string;
}

export interface OrderSort {
  field: 'price' | 'volume' | 'date' | 'distance';
  direction: 'asc' | 'desc';
}
```

### Form Types

```typescript
// types/forms.types.ts
import { z } from 'zod';
import { calculatorSchema } from '@/lib/validations/calculator.schema';

export type CalculatorFormData = z.infer<typeof calculatorSchema>;

export interface FormFieldProps<T> {
  name: keyof T;
  label: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}
```

---

## G. Performance Optimizations

### 1. Render Optimizations

```typescript
// components/orderbook/OrderCard.tsx
import { memo } from 'react';

interface OrderCardProps {
  order: Order;
  onSelect: (order: Order) => void;
  isSelected: boolean;
}

// Memoize to prevent unnecessary re-renders
export const OrderCard = memo(function OrderCard({ 
  order, 
  onSelect, 
  isSelected 
}: OrderCardProps) {
  return (
    <div 
      className={cn(
        'p-4 rounded-lg border transition-colors',
        isSelected ? 'border-primary bg-primary/5' : 'border-border'
      )}
      onClick={() => onSelect(order)}
    >
      {/* Card content */}
    </div>
  );
}, (prev, next) => {
  // Custom comparison - only re-render if order changes or selection changes
  return prev.order.id === next.order.id && 
         prev.isSelected === next.isSelected;
});
```

### 2. Virtualization for Large Lists

```typescript
// components/orderbook/OrderList.tsx
import { useVirtualizer } from '@tanstack/react-virtual';

export function OrderList({ orders, onSelect }: OrderListProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  
  const virtualizer = useVirtualizer({
    count: orders.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 120, // Estimated row height
    overscan: 5, // Render 5 extra items
  });
  
  return (
    <div ref={parentRef} className="h-full overflow-auto">
      <div style={{ height: `${virtualizer.getTotalSize()}px` }}>
        {virtualizer.getVirtualItems().map((virtualItem) => (
          <div
            key={virtualItem.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: `${virtualItem.size}px`,
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            <OrderCard 
              order={orders[virtualItem.index]} 
              onSelect={onSelect}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 3. Code Splitting

```typescript
// app/(dashboard)/page.tsx
import { Suspense, lazy } from 'react';
import { CalculatorSkeleton } from '@/components/skeletons';

// Lazy load heavy components
const CalculatorContainer = lazy(() => 
  import('@/components/calculator/CalculatorContainer')
);

const OrderBookContainer = lazy(() => 
  import('@/components/orderbook/OrderBookContainer')
);

export default function DashboardPage() {
  return (
    <div className="flex h-full gap-4">
      <div className="w-1/2">
        <Suspense fallback={<CalculatorSkeleton />}>
          <CalculatorContainer />
        </Suspense>
      </div>
      <div className="w-1/2">
        <Suspense fallback={<OrderBookSkeleton />}>
          <OrderBookContainer />
        </Suspense>
      </div>
    </div>
  );
}
```

### 4. Calculation Memoization

```typescript
// hooks/useCalculation.ts
import { useMemo } from 'react';
import { calculateResults } from '@/lib/calculations';

export const useCalculation = (inputs: CalculatorInputs) => {
  return useMemo(() => {
    // Heavy calculation only runs when inputs change
    return calculateResults(inputs);
  }, [
    inputs.priceWithVAT,
    inputs.priceWithoutVAT,
    inputs.distance,
    inputs.tariff,
    inputs.paymentDays,
    inputs.financingRate,
    inputs.mode,
    inputs.taxMode,
  ]);
};
```

---

## H. Key Implementation Files

### Store Implementation

```typescript
// stores/calculator.store.ts
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { CalculatorInputs, CalculationResults } from '@/types';
import { calculateResults } from '@/lib/calculations';

interface CalculatorState extends CalculatorInputs {
  results: CalculationResults | null;
  isCalculating: boolean;
  
  setMode: (mode: CalculatorInputs['mode']) => void;
  setTaxMode: (taxMode: CalculatorInputs['taxMode']) => void;
  setPrice: (type: 'with' | 'without', value: number | null) => void;
  setLogistics: (distance: number | null, tariff: number | null) => void;
  setFinance: (days: number, rate: number) => void;
  calculate: () => void;
  reset: () => void;
}

const initialState: CalculatorInputs = {
  mode: 'trader',
  taxMode: 'osno',
  priceWithVAT: null,
  priceWithoutVAT: null,
  distance: null,
  tariff: null,
  paymentDays: 14,
  financingRate: 12,
};

export const useCalculatorStore = create<CalculatorState>()(
  devtools(
    immer(
      persist(
        (set, get) => ({
          ...initialState,
          results: null,
          isCalculating: false,
          
          setMode: (mode) => {
            set({ mode });
            get().calculate();
          },
          
          setTaxMode: (taxMode) => {
            set({ taxMode });
            get().calculate();
          },
          
          setPrice: (type, value) => {
            set((state) => {
              if (type === 'with') {
                state.priceWithVAT = value;
                state.priceWithoutVAT = value ? value / 1.2 : null;
              } else {
                state.priceWithoutVAT = value;
                state.priceWithVAT = value ? value * 1.2 : null;
              }
            });
            get().calculate();
          },
          
          setLogistics: (distance, tariff) => {
            set({ distance, tariff });
            get().calculate();
          },
          
          setFinance: (days, rate) => {
            set({ paymentDays: days, financingRate: rate });
            get().calculate();
          },
          
          calculate: () => {
            const state = get();
            const results = calculateResults(state);
            set({ results });
          },
          
          reset: () => {
            set({ ...initialState, results: null });
          },
        }),
        {
          name: 'calculator-storage',
          partialize: (state) => ({
            mode: state.mode,
            taxMode: state.taxMode,
          }),
        }
      )
    ),
    { name: 'CalculatorStore' }
  )
);
```

### Validation Schema

```typescript
// lib/validations/calculator.schema.ts
import { z } from 'zod';
import { UserMode, TaxMode } from '@/types/enums';

export const calculatorSchema = z.object({
  mode: z.nativeEnum(UserMode),
  taxMode: z.nativeEnum(TaxMode),
  
  priceWithVAT: z.number()
    .min(1000, 'Минимальная цена 1000 ₽')
    .max(100000, 'Максимальная цена 100000 ₽')
    .nullable(),
    
  priceWithoutVAT: z.number()
    .min(833, 'Минимальная цена без НДС 833 ₽')
    .max(83333, 'Максимальная цена без НДС 83333 ₽')
    .nullable(),
    
  distance: z.number()
    .min(1, 'Минимальное расстояние 1 км')
    .max(5000, 'Максимальное расстояние 5000 км')
    .nullable(),
    
  tariff: z.number()
    .min(1, 'Минимальный тариф 1 ₽/км')
    .max(100, 'Максимальный тариф 100 ₽/км')
    .nullable(),
    
  paymentDays: z.number()
    .min(0, 'Минимум 0 дней')
    .max(180, 'Максимум 180 дней'),
    
  financingRate: z.number()
    .min(0, 'Минимальная ставка 0%')
    .max(100, 'Максимальная ставка 100%'),
});

export type CalculatorSchema = z.infer<typeof calculatorSchema>;
```

---

## Summary

Эта архитектура обеспечивает:

1. **Масштабируемость** - чёткое разделение ответственности
2. **Поддерживаемость** - типизация и документация
3. **Производительность** - оптимизации и кэширование
4. **Надёжность** - валидация и обработка ошибок
5. **UX** - real-time updates и responsive design
