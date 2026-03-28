# AGRO VELES - Architecture Overview

## Обзор архитектуры Frontend приложения

---

## Диаграмма компонентов

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              AGRO VELES APP                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                          APP LAYER                                    │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────┐   │   │
│  │  │  (auth)      │  │ (dashboard)  │  │        API Routes        │   │   │
│  │  │  - login     │  │  - page.tsx  │  │  - webhooks              │   │   │
│  │  │  - layout    │  │  - layout    │  │  - proxy                 │   │   │
│  │  └──────────────┘  └──────────────┘  └──────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                      COMPONENTS LAYER                                 │   │
│  │                                                                       │   │
│  │  ┌─────────────────────┐  ┌──────────────────────────────────────┐   │   │
│  │  │    CALCULATOR       │  │           ORDER BOOK                 │   │   │
│  │  │  ┌───────────────┐  │  │  ┌──────────────┐  ┌──────────────┐  │   │   │
│  │  │  │ Container     │  │  │  │   Offers     │  │  Requests    │  │   │   │
│  │  │  │ Form          │  │  │  │   - Header   │  │   - Header   │  │   │   │
│  │  │  │ ModeSelector  │  │  │  │   - Filters  │  │   - Filters  │  │   │   │
│  │  │  │ TaxSelector   │  │  │  │   - List     │  │   - List     │  │   │   │
│  │  │  │ PriceSection  │  │  │  │   - Card     │  │   - Card     │  │   │   │
│  │  │  │ ResultsPanel  │  │  │  │   - Virtual  │  │   - Virtual  │  │   │   │
│  │  │  └───────────────┘  │  │  └──────────────┘  └──────────────┘  │   │   │
│  │  └─────────────────────┘  └──────────────────────────────────────┘   │   │
│  │                                                                       │   │
│  │  ┌─────────────────────┐  ┌──────────────────────────────────────┐   │   │
│  │  │      SHARED         │  │           UI (shadcn)                │   │   │
│  │  │  - CurrencyInput    │  │  - Button, Card, Input               │   │   │
│  │  │  - FormField        │  │  - Select, Badge, Tabs               │   │   │
│  │  │  - SplitLayout      │  │  - Dialog, Toast, Table              │   │   │
│  │  │  - DataTable        │  │  - Skeleton, ScrollArea              │   │   │
│  │  └─────────────────────┘  └──────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                        STORES LAYER (Zustand)                         │   │
│  │                                                                       │   │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────┐   │   │
│  │  │ CalculatorStore │  │ OrderBookStore  │  │      UIStore        │   │   │
│  │  │ ─────────────── │  │ ─────────────── │  │ ─────────────────   │   │   │
│  │  │ mode            │  │ offers[]        │  │ sidebarOpen         │   │   │
│  │  │ taxMode         │  │ requests[]      │  │ activeModal         │   │   │
│  │  │ priceWithVAT    │  │ filters         │  │ toastQueue          │   │   │
│  │  │ priceWithoutVAT │  │ sort            │  │ theme               │   │   │
│  │  │ distance        │  │ search          │  │                     │   │   │
│  │  │ tariff          │  │ selectedOrder   │  │                     │   │   │
│  │  │ paymentDays     │  │ isLoading       │  │                     │   │   │
│  │  │ financingRate   │  │                 │  │                     │   │   │
│  │  │ results         │  │                 │  │                     │   │   │
│  │  │ savedCalcs[]    │  │                 │  │                     │   │   │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────────┘   │   │
│  │                                                                       │   │
│  │  ┌─────────────────┐                                                  │   │
│  │  │   AuthStore     │                                                  │   │
│  │  │ ─────────────── │                                                  │   │
│  │  │ user            │                                                  │   │
│  │  │ tokens          │                                                  │   │
│  │  │ isAuthenticated │                                                  │   │
│  │  └─────────────────┘                                                  │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                         HOOKS LAYER                                   │   │
│  │                                                                       │   │
│  │  useCalculator()  useOrderBook()  useDebounce()  useWebSocket()      │   │
│  │  useMediaQuery()  useLocalStorage()  useStoreHydration()             │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                      API LAYER (React Query)                          │   │
│  │                                                                       │   │
│  │  useOrders()  useOrder()  useSaveCalculation()  useUser()            │   │
│  │                                                                       │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │   │
│  │  │    client    │  │  endpoints   │  │ interceptors │               │   │
│  │  │  (axios)     │  │  (URLs)      │  │ (auth/error) │               │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘               │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                      CALCULATIONS LAYER                               │   │
│  │                                                                       │   │
│  │  priceCalculator.ts    logisticsCalculator.ts    financeCalculator.ts │   │
│  │                                                                       │   │
│  │  calculateResults() → CalculationResults                            │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                        TYPES LAYER                                    │   │
│  │                                                                       │   │
│  │  enums.ts    common.types.ts    calculator.types.ts    orderbook.ts │   │
│  │  api.types.ts    forms.types.ts                                      │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                       UTILITIES LAYER                                 │   │
│  │                                                                       │   │
│  │  cn()    formatCurrency()    formatPercent()    formatDate()         │   │
│  │  formatVolume()    formatNumber()    debounce()    throttle()        │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              DATA FLOW                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐                                                           │
│  │  USER INPUT  │                                                           │
│  └──────┬───────┘                                                           │
│         │                                                                    │
│         ▼                                                                    │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                    REACT HOOK FORM                                    │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │   │
│  │  │ Price Input  │  │ Distance     │  │ Payment Days │               │   │
│  │  │ (with VAT)   │  │ Input        │  │ Input        │               │   │
│  │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘               │   │
│  │         │                 │                 │                        │   │
│  │         └─────────────────┴─────────────────┘                        │   │
│  │                           │                                          │   │
│  │                    ┌──────┴──────┐                                   │   │
│  │                    │ ZOD VALIDATE │                                   │   │
│  │                    └──────┬──────┘                                   │   │
│  └───────────────────────────┼──────────────────────────────────────────┘   │
│                              │                                               │
│                              ▼                                               │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                    ZUSTAND STORE                                      │   │
│  │  ┌────────────────────────────────────────────────────────────────┐  │   │
│  │  │  setPrice() → auto-calculate VAT → update store state         │  │   │
│  │  │  setLogistics() → update store state                          │  │   │
│  │  │  setFinance() → update store state                            │  │   │
│  │  │  calculate() → trigger calculation                            │  │   │
│  │  └────────────────────────┬───────────────────────────────────────┘  │   │
│  └───────────────────────────┼──────────────────────────────────────────┘   │
│                              │                                               │
│                              ▼                                               │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                 CALCULATION ENGINE                                    │   │
│  │                                                                       │   │
│  │  calculateResults(inputs):                                          │   │
│  │    1. Calculate VAT (20% for OSNO)                                  │   │
│  │    2. Calculate logistics (distance × tariff)                       │   │
│  │    3. Calculate financing (price × rate × days/365)                 │   │
│  │    4. Calculate gross profit                                        │   │
│  │    5. Apply tax (15% for USN)                                       │   │
│  │    6. Calculate net profit & margin                                 │   │
│  │    7. Return CalculationResults                                     │   │
│  │                                                                       │   │
│  └───────────────────────────┬──────────────────────────────────────────┘   │
│                              │                                               │
│                              ▼                                               │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                    RESULTS PANEL                                      │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │   │
│  │  │ Gross Profit │  │ Net Profit   │  │ Margin %     │               │   │
│  │  │ 1,234,567 ₽  │  │ 987,654 ₽   │  │ 15.4%        │               │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘               │   │
│  │                                                                       │   │
│  │  ┌────────────────────────────────────────────────────────────────┐  │   │
│  │  │  BREAKDOWN: Revenue - VAT - Logistics - Financing = Net       │  │   │
│  │  └────────────────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## OrderBook Real-time Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         REAL-TIME ORDER BOOK                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────────┐         WebSocket          ┌─────────────────────┐  │
│  │   SERVER (Backend)  │◄──────────────────────────►│   CLIENT (Frontend) │  │
│  └──────────┬──────────┘                            └──────────┬──────────┘  │
│             │                                                   │            │
│             │  ORDER_CREATED                                    │            │
│             │ ────────────────────────────────────────────────►│            │
│             │  { id, crop, price, volume, ... }                 │            │
│             │                                                   │            │
│             │  ORDER_UPDATED                                    │            │
│             │ ────────────────────────────────────────────────►│            │
│             │  { id, price: 15500 → 15800 }                     │            │
│             │                                                   │            │
│             │  ORDER_DELETED                                    │            │
│             │ ────────────────────────────────────────────────►│            │
│             │  { id: "ord_123" }                                │            │
│             │                                                   │            │
│             │◄────────────────────────────────────────────────  │            │
│             │  PONG (keep-alive)                                │            │
│             │                                                   │            │
│  ┌──────────┴──────────┐                            ┌──────────┴──────────┐  │
│  │  ┌───────────────┐  │                            │  ┌───────────────┐  │  │
│  │  │  PostgreSQL   │  │                            │  │ useOrderBook  │  │  │
│  │  │  + Redis      │  │                            │  │    Store      │  │  │
│  │  └───────────────┘  │                            │  └───────────────┘  │  │
│  └─────────────────────┘                            └─────────────────────┘  │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  CLIENT-SIDE PROCESSING:                                              │   │
│  │                                                                       │   │
│  │  1. WebSocket receives message                                        │   │
│  │  2. Message parsed and validated                                      │   │
│  │  3. Zustand store updated (immer ensures immutability)                │   │
│  │  4. React re-renders affected components                              │   │
│  │  5. Virtualized list updates only visible items                       │   │
│  │  6. Memoized OrderCard prevents unnecessary re-renders                │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## State Management Strategy

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      STATE DISTRIBUTION                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  GLOBAL STATE (Zustand Stores)                                        │   │
│  │  ─────────────────────────────                                        │   │
│  │                                                                       │   │
│  │  • Calculator inputs & results     • OrderBook data & filters        │   │
│  │  • User auth & profile             • UI state (sidebar, theme)       │   │
│  │  • Saved calculations history      • Toast notifications             │   │
│  │                                                                       │   │
│  │  PERSISTED: mode, taxMode, theme, savedCalculations, auth            │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  SERVER STATE (React Query)                                           │   │
│  │  ──────────────────────────                                           │   │
│  │                                                                       │   │
│  │  • Orders list (cached)            • User profile                     │   │
│  │  • Order details                   • Reference data (crops, regions)  │   │
│  │                                                                       │   │
│  │  CACHING: 30s stale time, background refetch, optimistic updates     │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  FORM STATE (React Hook Form)                                         │   │
│  │  ────────────────────────────                                         │   │
│  │                                                                       │   │
│  │  • Field values                    • Validation errors               │   │
│  │  • Dirty states                    • Touched fields                  │   │
│  │                                                                       │   │
│  │  SYNC: Form changes sync to Zustand store via watch()                │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  LOCAL UI STATE (useState)                                            │   │
│  │  ─────────────────────────                                            │   │
│  │                                                                       │   │
│  │  • Accordion open/close            • Hover states                    │   │
│  │  • Dropdown open                   • Animation states                │   │
│  │  • Input focus                     • Scroll position                 │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  DERIVED STATE (useMemo)                                              │   │
│  │  ───────────────────────                                              │   │
│  │                                                                       │   │
│  │  • Filtered orders                 • Sorted orders                   │   │
│  │  • Calculation results             • Formatted display values        │   │
│  │                                                                       │   │
│  │  MEMOIZED: Only recalculate when dependencies change                 │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Performance Optimizations

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     PERFORMANCE STRATEGY                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  RENDER OPTIMIZATIONS                                                 │   │
│  │  ────────────────────                                                 │   │
│  │                                                                       │   │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────┐   │   │
│  │  │  memo()         │  │ useMemo()       │  │ useCallback()       │   │   │
│  │  │  ─────────────  │  │ ─────────────── │  │ ─────────────────   │   │   │
│  │  │  OrderCard      │  │ filteredOrders  │  │ onSelect handlers   │   │   │
│  │  │  ResultPanel    │  │ calculation     │  │ event callbacks     │   │   │
│  │  │  OrderListItem  │  │ formatted data  │  │ dispatch actions    │   │   │
│  │  └─────────────────┘  └─────────────────┘  └─────────────────────┘   │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  LIST VIRTUALIZATION                                                  │   │
│  │  ───────────────────                                                  │   │
│  │                                                                       │   │
│  │  @tanstack/react-virtual                                              │   │
│  │                                                                       │   │
│  │  Before: 1000 orders × 120px = 120000px height                        │   │
│  │  After:  10 visible × 120px = 1200px rendered                         │   │
│  │                                                                       │   │
│  │  Result: 99% less DOM nodes, smooth 60fps scrolling                   │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  CODE SPLITTING                                                       │   │
│  │  ────────────────                                                     │   │
│  │                                                                       │   │
│  │  lazy(() => import('./CalculatorContainer'))                          │   │
│  │  lazy(() => import('./OrderBookContainer'))                           │   │
│  │                                                                       │   │
│  │  Initial bundle: ~150KB                                               │   │
│  │  Lazy chunks: ~50KB each                                              │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │  CACHING STRATEGY                                                     │   │
│  │  ─────────────────                                                    │   │
│  │                                                                       │   │
│  │  React Query:                                                         │   │
│  │    • staleTime: 30s (data considered fresh)                          │   │
│  │    • cacheTime: 5min (keep in memory)                                │   │
│  │    • refetchOnWindowFocus: false                                     │   │
│  │                                                                       │   │
│  │  Zustand persist:                                                     │   │
│  │    • Settings: localStorage                                          │   │
│  │    • Calculations: localStorage                                      │   │
│  │                                                                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| **Zustand over Redux** | Simpler API, less boilerplate, excellent TypeScript support |
| **App Router over Pages** | Better performance, nested layouts, server components |
| **shadcn/ui components** | Customizable, accessible, consistent with Tailwind |
| **React Query for server state** | Caching, background updates, optimistic updates |
| **Zod for validation** | Type-safe, runtime validation, single source of truth |
| **Immer in stores** | Immutable updates with mutable syntax |
| **Virtualization for lists** | Handle 1000+ orders without performance issues |
| **WebSocket for real-time** | Instant updates, reduced polling |

---

## File Size Budget

| Category | Target Size |
|----------|-------------|
| Initial JS bundle | < 200KB gzipped |
| Lazy-loaded chunks | < 100KB each |
| Images | < 500KB total |
| Fonts | < 100KB |
| API response (orders) | < 50KB |

---

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

---

## Security Considerations

1. **XSS Prevention**: All user input sanitized, React's built-in escaping
2. **CSRF Protection**: SameSite cookies, CSRF tokens
3. **Auth**: JWT with refresh tokens, secure httpOnly cookies
4. **CSP**: Content Security Policy headers
5. **Input Validation**: Zod schemas on client and server
