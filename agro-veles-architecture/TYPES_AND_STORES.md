# AGRO VELES - Types & Stores

## Complete TypeScript Types and Zustand Store Implementations

---

## 1. TypeScript Types

### types/enums.ts

```typescript
/**
 * User operation modes
 */
export enum UserMode {
  TRADER = 'trader',
  AGENT = 'agent',
}

/**
 * Tax calculation modes
 */
export enum TaxMode {
  OSNO = 'osno',  // Общая система налогообложения (20% НДС)
  USN = 'usn',    // Упрощенная система налогообложения
}

/**
 * Order types in the order book
 */
export enum OrderType {
  OFFER = 'offer',     // Предложение (продажа)
  REQUEST = 'request', // Запрос (покупка)
}

/**
 * Order lifecycle statuses
 */
export enum OrderStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  CLOSED = 'closed',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

/**
 * Agricultural crop types
 */
export enum CropType {
  WHEAT = 'wheat',
  CORN = 'corn',
  BARLEY = 'barley',
  SUNFLOWER = 'sunflower',
  SOYBEAN = 'soybean',
  RAPESEED = 'rapeseed',
  PEAS = 'peas',
  OATS = 'oats',
  MILLET = 'millet',
  BUCKWHEAT = 'buckwheat',
}

/**
 * Quality grades for crops
 */
export enum QualityGrade {
  GRADE_1 = '1',
  GRADE_2 = '2',
  GRADE_3 = '3',
  GRADE_4 = '4',
  FEED = 'feed',
  SEED = 'seed',
}

/**
 * Delivery terms (Incoterms-like)
 */
export enum DeliveryTerms {
  EXW = 'exw',   // Ex Works
  FCA = 'fca',   // Free Carrier
  CPT = 'cpt',   // Carriage Paid To
  CIF = 'cif',   // Cost, Insurance and Freight
  FOB = 'fob',   // Free On Board
}

/**
 * Payment terms
 */
export enum PaymentTerms {
  PREPAYMENT = 'prepayment',
  POSTPAYMENT = 'postpayment',
  PARTIAL = 'partial',
  LETTER_OF_CREDIT = 'letter_of_credit',
}

/**
 * Currency codes
 */
export enum Currency {
  RUB = 'RUB',
  USD = 'USD',
  EUR = 'EUR',
  CNY = 'CNY',
}

/**
 * UI Toast types
 */
export enum ToastType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

/**
 * Sort directions
 */
export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc',
}
```

### types/common.types.ts

```typescript
import { ToastType } from './enums';

/**
 * Base entity interface with common fields
 */
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/**
 * API error response
 */
export interface ApiError {
  code: string;
  message: string;
  field?: string;
  details?: Record<string, string[]>;
  timestamp: string;
}

/**
 * Toast notification
 */
export interface Toast {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * Select option for dropdowns
 */
export interface SelectOption<T = string> {
  value: T;
  label: string;
  disabled?: boolean;
  description?: string;
}

/**
 * Filter range
 */
export interface RangeFilter<T = number> {
  min?: T;
  max?: T;
}

/**
 * Coordinates for maps
 */
export interface Coordinates {
  lat: number;
  lng: number;
}

/**
 * Address information
 */
export interface Address {
  region: string;
  district?: string;
  city?: string;
  coordinates?: Coordinates;
}

/**
 * Company information
 */
export interface Company {
  id: string;
  name: string;
  inn: string;
  kpp?: string;
  address: Address;
  phone?: string;
  email?: string;
}

/**
 * User profile
 */
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  company: Company;
  role: 'admin' | 'manager' | 'trader' | 'viewer';
  isActive: boolean;
  lastLoginAt?: string;
}
```

### types/calculator.types.ts

```typescript
import { UserMode, TaxMode, PaymentTerms } from './enums';

/**
 * Calculator input values
 */
export interface CalculatorInputs {
  /** Operation mode: trader or agent */
  mode: UserMode;
  
  /** Tax calculation mode */
  taxMode: TaxMode;
  
  /** Price per ton including VAT */
  priceWithVAT: number | null;
  
  /** Price per ton excluding VAT */
  priceWithoutVAT: number | null;
  
  /** Distance in kilometers */
  distance: number | null;
  
  /** Logistics tariff per km */
  tariff: number | null;
  
  /** Payment deferral in days */
  paymentDays: number;
  
  /** Annual financing rate percentage */
  financingRate: number;
}

/**
 * Calculation breakdown details
 */
export interface CalculationBreakdown {
  /** Total revenue */
  revenue: number;
  
  /** VAT amount (if applicable) */
  vat: number;
  
  /** Total logistics cost */
  logistics: number;
  
  /** Financing cost for deferral */
  financing: number;
  
  /** Other costs (taxes, commissions) */
  otherCosts: number;
  
  /** Sum of all costs */
  totalCosts: number;
}

/**
 * Calculation results
 */
export interface CalculationResults {
  /** VAT amount calculated */
  vatAmount: number;
  
  /** Base price per ton (without VAT) */
  pricePerTon: number;
  
  /** Total logistics cost */
  logisticsCost: number;
  
  /** Logistics cost per ton */
  logisticsCostPerTon: number;
  
  /** Total financing cost */
  financingCost: number;
  
  /** Financing cost per ton */
  financingCostPerTon: number;
  
  /** Gross profit (before taxes) */
  grossProfit: number;
  
  /** Net profit (after all deductions) */
  netProfit: number;
  
  /** Profit margin percentage */
  margin: number;
  
  /** Profit per ton */
  marginPerTon: number;
  
  /** Detailed cost breakdown */
  breakdown: CalculationBreakdown;
}

/**
 * Saved calculation for history
 */
export interface SavedCalculation {
  id: string;
  name?: string;
  inputs: CalculatorInputs;
  results: CalculationResults;
  createdAt: string;
  tags?: string[];
}

/**
 * Calculation comparison
 */
export interface CalculationComparison {
  id: string;
  name: string;
  calculations: SavedCalculation[];
  createdAt: string;
}

/**
 * Agent commission settings
 */
export interface AgentCommission {
  enabled: boolean;
  percentage: number;
  minAmount?: number;
  maxAmount?: number;
}

/**
 * Extended calculator inputs with agent settings
 */
export interface ExtendedCalculatorInputs extends CalculatorInputs {
  agentCommission?: AgentCommission;
  volume?: number;
  deliveryTerms?: string;
  notes?: string;
}
```

### types/orderbook.types.ts

```typescript
import { 
  OrderType, 
  OrderStatus, 
  CropType, 
  QualityGrade, 
  DeliveryTerms,
  Currency,
  SortDirection 
} from './enums';
import { BaseEntity, Address, Company } from './common.types';

/**
 * Logistics information for an order
 */
export interface OrderLogistics {
  /** Distance in kilometers */
  distance: number;
  
  /** Tariff per km */
  tariff: number;
  
  /** Calculated total cost */
  estimatedCost: number;
  
  /** Delivery method */
  method?: 'auto' | 'rail' | 'water' | 'mixed';
  
  /** Loading point */
  loadingPoint?: Address;
  
  /** Unloading point */
  unloadingPoint?: Address;
}

/**
 * Order owner/contact information
 */
export interface OrderOwner {
  id: string;
  name: string;
  company: string;
  phone: string;
  email?: string;
  isVerified: boolean;
}

/**
 * Quality parameters for crops
 */
export interface QualityParameters {
  humidity?: number;
  protein?: number;
  gluten?: number;
  fallingNumber?: number;
  nature?: number;
  weedAdmixture?: number;
  grainAdmixture?: number;
  [key: string]: number | undefined;
}

/**
 * Main order entity
 */
export interface Order extends BaseEntity {
  /** Order type: offer or request */
  type: OrderType;
  
  /** Current status */
  status: OrderStatus;
  
  /** Crop type */
  crop: CropType;
  
  /** Volume in tons */
  volume: number;
  
  /** Available volume (for partial deals) */
  availableVolume?: number;
  
  /** Quality grade */
  quality: QualityGrade;
  
  /** Detailed quality parameters */
  qualityParams?: QualityParameters;
  
  /** Price per ton */
  price: number;
  
  /** Price type */
  priceType: 'with_vat' | 'without_vat';
  
  /** Currency */
  currency: Currency;
  
  /** Region */
  region: string;
  
  /** District */
  district: string;
  
  /** Delivery terms */
  deliveryTerms: DeliveryTerms;
  
  /** Logistics information */
  logistics?: OrderLogistics;
  
  /** Order owner */
  owner: OrderOwner;
  
  /** Additional notes */
  notes?: string;
  
  /** Expiration date */
  expiresAt?: string;
  
  /** View count */
  viewCount?: number;
  
  /** Is favorite */
  isFavorite?: boolean;
  
  /** Tags */
  tags?: string[];
}

/**
 * Order filters
 */
export interface OrderFilters {
  /** Filter by crop types */
  crop?: CropType[];
  
  /** Filter by regions */
  region?: string[];
  
  /** Filter by quality grades */
  quality?: QualityGrade[];
  
  /** Minimum volume */
  minVolume?: number;
  
  /** Maximum volume */
  maxVolume?: number;
  
  /** Minimum price */
  minPrice?: number;
  
  /** Maximum price */
  maxPrice?: number;
  
  /** Date range start */
  dateFrom?: string;
  
  /** Date range end */
  dateTo?: string;
  
  /** Filter by status */
  status?: OrderStatus[];
  
  /** Filter by delivery terms */
  deliveryTerms?: DeliveryTerms[];
  
  /** Only favorites */
  favoritesOnly?: boolean;
  
  /** Filter by owner */
  ownerId?: string;
}

/**
 * Order sort configuration
 */
export interface OrderSort {
  /** Sort field */
  field: 'price' | 'volume' | 'date' | 'distance' | 'relevance';
  
  /** Sort direction */
  direction: SortDirection;
}

/**
 * Order book state
 */
export interface OrderBookState {
  /** Offers list */
  offers: Order[];
  
  /** Requests list */
  requests: Order[];
  
  /** Current filters */
  filters: OrderFilters;
  
  /** Current sort */
  sort: OrderSort;
  
  /** Search query */
  search: string;
  
  /** Loading state */
  isLoading: boolean;
  
  /** Error state */
  error: string | null;
  
  /** Selected order */
  selectedOrder: Order | null;
  
  /** Pagination */
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

/**
 * Order preview (lightweight version)
 */
export interface OrderPreview {
  id: string;
  crop: CropType;
  volume: number;
  price: number;
  region: string;
  createdAt: string;
}

/**
 * Order statistics
 */
export interface OrderStatistics {
  totalOrders: number;
  totalVolume: number;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
  priceTrend: 'up' | 'down' | 'stable';
  lastUpdated: string;
}
```

### types/api.types.ts

```typescript
import { ApiError } from './common.types';

/**
 * API request config
 */
export interface ApiRequestConfig {
  /** Skip auth header */
  skipAuth?: boolean;
  
  /** Custom timeout */
  timeout?: number;
  
  /** Retry count */
  retries?: number;
  
  /** Cache key for React Query */
  cacheKey?: string;
}

/**
 * API response wrapper
 */
export interface ApiResponse<T> {
  /** Response data */
  data: T;
  
  /** Success flag */
  success: boolean;
  
  /** Response message */
  message?: string;
  
  /** Timestamp */
  timestamp: string;
}

/**
 * API list response
 */
export interface ApiListResponse<T> extends ApiResponse<T[]> {
  /** Total count */
  total: number;
  
  /** Page number */
  page: number;
  
  /** Items per page */
  limit: number;
}

/**
 * WebSocket message types
 */
export type WSMessageType = 
  | 'ORDER_CREATED'
  | 'ORDER_UPDATED'
  | 'ORDER_DELETED'
  | 'PRICE_CHANGED'
  | 'VOLUME_CHANGED'
  | 'STATUS_CHANGED'
  | 'USER_CONNECTED'
  | 'USER_DISCONNECTED'
  | 'PING'
  | 'PONG';

/**
 * WebSocket message
 */
export interface WSMessage<T = unknown> {
  /** Message type */
  type: WSMessageType;
  
  /** Message payload */
  payload: T;
  
  /** Timestamp */
  timestamp: string;
  
  /** Sender ID */
  senderId?: string;
}

/**
 * Auth tokens
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

/**
 * Login credentials
 */
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * Login response
 */
export interface LoginResponse {
  user: import('./common.types').User;
  tokens: AuthTokens;
}

/**
 * Query parameters for list endpoints
 */
export interface ListQueryParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  [key: string]: unknown;
}
```

---

## 2. Zustand Stores

### stores/calculator.store.ts

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { CalculatorInputs, CalculationResults, SavedCalculation } from '@/types';
import { UserMode, TaxMode } from '@/types/enums';
import { calculateResults } from '@/lib/calculations';

/**
 * Calculator store state interface
 */
interface CalculatorState extends CalculatorInputs {
  /** Calculation results */
  results: CalculationResults | null;
  
  /** Loading state for async operations */
  isCalculating: boolean;
  
  /** Saved calculations history */
  savedCalculations: SavedCalculation[];
  
  /** Currently selected saved calculation */
  selectedCalculation: SavedCalculation | null;
  
  /** Last calculation timestamp */
  lastCalculatedAt: string | null;
  
  // Actions
  setMode: (mode: UserMode) => void;
  setTaxMode: (taxMode: TaxMode) => void;
  setPrice: (type: 'with' | 'without', value: number | null) => void;
  setLogistics: (distance: number | null, tariff: number | null) => void;
  setFinance: (days: number, rate: number) => void;
  calculate: () => void;
  saveCalculation: (name?: string) => void;
  loadCalculation: (id: string) => void;
  deleteCalculation: (id: string) => void;
  reset: () => void;
  resetToDefaults: () => void;
}

/**
 * Initial state values
 */
const initialState: CalculatorInputs = {
  mode: UserMode.TRADER,
  taxMode: TaxMode.OSNO,
  priceWithVAT: null,
  priceWithoutVAT: null,
  distance: null,
  tariff: null,
  paymentDays: 14,
  financingRate: 12,
};

/**
 * Calculator store with Zustand
 * Features: Immer for immutable updates, Devtools for debugging, Persist for localStorage
 */
export const useCalculatorStore = create<CalculatorState>()(
  devtools(
    immer(
      persist(
        (set, get) => ({
          // Initial state
          ...initialState,
          results: null,
          isCalculating: false,
          savedCalculations: [],
          selectedCalculation: null,
          lastCalculatedAt: null,

          /**
           * Set operation mode (trader/agent)
           */
          setMode: (mode) => {
            set((state) => {
              state.mode = mode;
            });
            get().calculate();
          },

          /**
           * Set tax mode (OSNO/USN)
           */
          setTaxMode: (taxMode) => {
            set((state) => {
              state.taxMode = taxMode;
            });
            get().calculate();
          },

          /**
           * Set price with automatic VAT calculation
           */
          setPrice: (type, value) => {
            set((state) => {
              const VAT_RATE = 0.2;
              
              if (type === 'with') {
                state.priceWithVAT = value;
                state.priceWithoutVAT = value ? Number((value / (1 + VAT_RATE)).toFixed(2)) : null;
              } else {
                state.priceWithoutVAT = value;
                state.priceWithVAT = value ? Number((value * (1 + VAT_RATE)).toFixed(2)) : null;
              }
            });
            get().calculate();
          },

          /**
           * Set logistics parameters
           */
          setLogistics: (distance, tariff) => {
            set((state) => {
              state.distance = distance;
              state.tariff = tariff;
            });
            get().calculate();
          },

          /**
           * Set financing parameters
           */
          setFinance: (days, rate) => {
            set((state) => {
              state.paymentDays = days;
              state.financingRate = rate;
            });
            get().calculate();
          },

          /**
           * Perform calculation
           */
          calculate: () => {
            const state = get();
            const results = calculateResults(state);
            
            set((draft) => {
              draft.results = results;
              draft.lastCalculatedAt = new Date().toISOString();
            });
          },

          /**
           * Save current calculation to history
           */
          saveCalculation: (name) => {
            const state = get();
            if (!state.results) return;

            const savedCalculation: SavedCalculation = {
              id: crypto.randomUUID(),
              name: name || `Расчёт ${state.savedCalculations.length + 1}`,
              inputs: {
                mode: state.mode,
                taxMode: state.taxMode,
                priceWithVAT: state.priceWithVAT,
                priceWithoutVAT: state.priceWithoutVAT,
                distance: state.distance,
                tariff: state.tariff,
                paymentDays: state.paymentDays,
                financingRate: state.financingRate,
              },
              results: state.results,
              createdAt: new Date().toISOString(),
            };

            set((state) => {
              state.savedCalculations.unshift(savedCalculation);
              // Keep only last 50 calculations
              if (state.savedCalculations.length > 50) {
                state.savedCalculations = state.savedCalculations.slice(0, 50);
              }
            });
          },

          /**
           * Load calculation from history
           */
          loadCalculation: (id) => {
            const state = get();
            const calculation = state.savedCalculations.find((c) => c.id === id);
            
            if (!calculation) return;

            set((state) => {
              state.mode = calculation.inputs.mode;
              state.taxMode = calculation.inputs.taxMode;
              state.priceWithVAT = calculation.inputs.priceWithVAT;
              state.priceWithoutVAT = calculation.inputs.priceWithoutVAT;
              state.distance = calculation.inputs.distance;
              state.tariff = calculation.inputs.tariff;
              state.paymentDays = calculation.inputs.paymentDays;
              state.financingRate = calculation.inputs.financingRate;
              state.results = calculation.results;
              state.selectedCalculation = calculation;
            });
          },

          /**
           * Delete calculation from history
           */
          deleteCalculation: (id) => {
            set((state) => {
              state.savedCalculations = state.savedCalculations.filter((c) => c.id !== id);
              if (state.selectedCalculation?.id === id) {
                state.selectedCalculation = null;
              }
            });
          },

          /**
           * Reset calculator to last saved state
           */
          reset: () => {
            set((state) => {
              state.priceWithVAT = null;
              state.priceWithoutVAT = null;
              state.distance = null;
              state.tariff = null;
              state.results = null;
              state.selectedCalculation = null;
            });
          },

          /**
           * Reset all settings to defaults
           */
          resetToDefaults: () => {
            set((state) => {
              Object.assign(state, initialState);
              state.results = null;
              state.selectedCalculation = null;
            });
          },
        }),
        {
          name: 'agro-veles-calculator',
          partialize: (state) => ({
            // Only persist settings, not current calculation
            mode: state.mode,
            taxMode: state.taxMode,
            paymentDays: state.paymentDays,
            financingRate: state.financingRate,
            savedCalculations: state.savedCalculations,
          }),
        }
      )
    ),
    { name: 'CalculatorStore' }
  )
);
```

### stores/orderbook.store.ts

```typescript
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { Order, OrderFilters, OrderSort, OrderStatistics } from '@/types';
import { OrderType, OrderStatus, SortDirection } from '@/types/enums';

/**
 * Order book store state interface
 */
interface OrderBookState {
  // Data
  offers: Order[];
  requests: Order[];
  
  // Filters & Sort
  filters: OrderFilters;
  sort: OrderSort;
  search: string;
  
  // UI State
  isLoading: boolean;
  error: string | null;
  selectedOrder: Order | null;
  
  // Pagination
  page: number;
  limit: number;
  total: number;
  
  // Statistics
  statistics: Record<OrderType, OrderStatistics>;
  
  // Real-time
  lastUpdate: string | null;
  isConnected: boolean;
  
  // Actions
  setFilters: (filters: OrderFilters) => void;
  updateFilter: <K extends keyof OrderFilters>(key: K, value: OrderFilters[K]) => void;
  clearFilters: () => void;
  setSort: (sort: OrderSort) => void;
  setSearch: (search: string) => void;
  setPage: (page: number) => void;
  selectOrder: (order: Order | null) => void;
  
  // Data actions
  setOrders: (type: OrderType, orders: Order[]) => void;
  addOrder: (order: Order) => void;
  updateOrder: (order: Order) => void;
  removeOrder: (id: string) => void;
  
  // Async actions
  fetchOrders: (type: OrderType) => Promise<void>;
  refreshOrders: () => Promise<void>;
  
  // WebSocket actions
  setConnected: (connected: boolean) => void;
  handleWSMessage: (message: unknown) => void;
}

/**
 * Default filter values
 */
const defaultFilters: OrderFilters = {
  crop: undefined,
  region: undefined,
  quality: undefined,
  minVolume: undefined,
  maxVolume: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  dateFrom: undefined,
  dateTo: undefined,
  status: [OrderStatus.ACTIVE],
};

/**
 * Default sort
 */
const defaultSort: OrderSort = {
  field: 'date',
  direction: SortDirection.DESC,
};

/**
 * Order book store
 */
export const useOrderBookStore = create<OrderBookState>()(
  devtools(
    immer((set, get) => ({
      // Initial state
      offers: [],
      requests: [],
      filters: { ...defaultFilters },
      sort: { ...defaultSort },
      search: '',
      isLoading: false,
      error: null,
      selectedOrder: null,
      page: 1,
      limit: 50,
      total: 0,
      statistics: {
        [OrderType.OFFER]: {
          totalOrders: 0,
          totalVolume: 0,
          avgPrice: 0,
          minPrice: 0,
          maxPrice: 0,
          priceTrend: 'stable',
          lastUpdated: new Date().toISOString(),
        },
        [OrderType.REQUEST]: {
          totalOrders: 0,
          totalVolume: 0,
          avgPrice: 0,
          minPrice: 0,
          maxPrice: 0,
          priceTrend: 'stable',
          lastUpdated: new Date().toISOString(),
        },
      },
      lastUpdate: null,
      isConnected: false,

      /**
       * Set all filters
       */
      setFilters: (filters) => {
        set((state) => {
          state.filters = filters;
          state.page = 1; // Reset to first page
        });
        get().fetchOrders(OrderType.OFFER);
        get().fetchOrders(OrderType.REQUEST);
      },

      /**
       * Update single filter
       */
      updateFilter: (key, value) => {
        set((state) => {
          state.filters[key] = value;
          state.page = 1;
        });
        get().fetchOrders(OrderType.OFFER);
        get().fetchOrders(OrderType.REQUEST);
      },

      /**
       * Clear all filters
       */
      clearFilters: () => {
        set((state) => {
          state.filters = { ...defaultFilters };
          state.search = '';
          state.page = 1;
        });
        get().fetchOrders(OrderType.OFFER);
        get().fetchOrders(OrderType.REQUEST);
      },

      /**
       * Set sort configuration
       */
      setSort: (sort) => {
        set((state) => {
          state.sort = sort;
        });
        get().fetchOrders(OrderType.OFFER);
        get().fetchOrders(OrderType.REQUEST);
      },

      /**
       * Set search query
       */
      setSearch: (search) => {
        set((state) => {
          state.search = search;
          state.page = 1;
        });
        // Debounced fetch would be implemented in component
      },

      /**
       * Set current page
       */
      setPage: (page) => {
        set((state) => {
          state.page = page;
        });
        get().fetchOrders(OrderType.OFFER);
        get().fetchOrders(OrderType.REQUEST);
      },

      /**
       * Select an order
       */
      selectOrder: (order) => {
        set((state) => {
          state.selectedOrder = order;
        });
      },

      /**
       * Set orders for a type
       */
      setOrders: (type, orders) => {
        set((state) => {
          if (type === OrderType.OFFER) {
            state.offers = orders;
          } else {
            state.requests = orders;
          }
        });
      },

      /**
       * Add new order
       */
      addOrder: (order) => {
        set((state) => {
          if (order.type === OrderType.OFFER) {
            state.offers.unshift(order);
          } else {
            state.requests.unshift(order);
          }
          state.lastUpdate = new Date().toISOString();
        });
      },

      /**
       * Update existing order
       */
      updateOrder: (order) => {
        set((state) => {
          const list = order.type === OrderType.OFFER ? state.offers : state.requests;
          const index = list.findIndex((o) => o.id === order.id);
          if (index !== -1) {
            list[index] = order;
          }
          state.lastUpdate = new Date().toISOString();
        });
      },

      /**
       * Remove order by ID
       */
      removeOrder: (id) => {
        set((state) => {
          state.offers = state.offers.filter((o) => o.id !== id);
          state.requests = state.requests.filter((o) => o.id !== id);
          if (state.selectedOrder?.id === id) {
            state.selectedOrder = null;
          }
          state.lastUpdate = new Date().toISOString();
        });
      },

      /**
       * Fetch orders from API
       */
      fetchOrders: async (type) => {
        set((state) => {
          state.isLoading = true;
          state.error = null;
        });

        try {
          // API call would go here
          // const response = await api.getOrders(type, { ... });
          
          // Simulated for now
          await new Promise((resolve) => setTimeout(resolve, 500));
          
          set((state) => {
            state.isLoading = false;
          });
        } catch (error) {
          set((state) => {
            state.isLoading = false;
            state.error = error instanceof Error ? error.message : 'Unknown error';
          });
        }
      },

      /**
       * Refresh all orders
       */
      refreshOrders: async () => {
        await Promise.all([
          get().fetchOrders(OrderType.OFFER),
          get().fetchOrders(OrderType.REQUEST),
        ]);
      },

      /**
       * Set WebSocket connection status
       */
      setConnected: (connected) => {
        set((state) => {
          state.isConnected = connected;
        });
      },

      /**
       * Handle WebSocket message
       */
      handleWSMessage: (message) => {
        const msg = message as { type: string; payload: Order };
        
        switch (msg.type) {
          case 'ORDER_CREATED':
            get().addOrder(msg.payload);
            break;
          case 'ORDER_UPDATED':
            get().updateOrder(msg.payload);
            break;
          case 'ORDER_DELETED':
            get().removeOrder(msg.payload.id);
            break;
        }
      },
    })),
    { name: 'OrderBookStore' }
  )
);
```

### stores/ui.store.ts

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { Toast } from '@/types';

/**
 * UI store state interface
 */
interface UIState {
  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  
  // Modals
  activeModal: string | null;
  modalData: unknown;
  
  // Toasts
  toastQueue: Toast[];
  
  // Theme
  theme: 'light' | 'dark' | 'system';
  
  // Layout
  rightPanelWidth: number;
  leftPanelWidth: number;
  
  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapse: () => void;
  
  openModal: (id: string, data?: unknown) => void;
  closeModal: () => void;
  
  showToast: (toast: Omit<Toast, 'id'>) => void;
  dismissToast: (id: string) => void;
  clearToasts: () => void;
  
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  
  setPanelWidth: (side: 'left' | 'right', width: number) => void;
}

/**
 * Generate unique toast ID
 */
const generateToastId = () => `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

/**
 * UI store
 */
export const useUIStore = create<UIState>()(
  devtools(
    immer(
      persist(
        (set, get) => ({
          // Initial state
          sidebarOpen: true,
          sidebarCollapsed: false,
          activeModal: null,
          modalData: null,
          toastQueue: [],
          theme: 'system',
          rightPanelWidth: 50,
          leftPanelWidth: 50,

          /**
           * Toggle sidebar open/closed
           */
          toggleSidebar: () => {
            set((state) => {
              state.sidebarOpen = !state.sidebarOpen;
            });
          },

          /**
           * Set sidebar open state
           */
          setSidebarOpen: (open) => {
            set((state) => {
              state.sidebarOpen = open;
            });
          },

          /**
           * Toggle sidebar collapsed state
           */
          toggleSidebarCollapse: () => {
            set((state) => {
              state.sidebarCollapsed = !state.sidebarCollapsed;
            });
          },

          /**
           * Open a modal
           */
          openModal: (id, data) => {
            set((state) => {
              state.activeModal = id;
              state.modalData = data;
            });
          },

          /**
           * Close active modal
           */
          closeModal: () => {
            set((state) => {
              state.activeModal = null;
              state.modalData = null;
            });
          },

          /**
           * Show a toast notification
           */
          showToast: (toast) => {
            const id = generateToastId();
            const newToast: Toast = {
              ...toast,
              id,
              duration: toast.duration || 5000,
            };

            set((state) => {
              state.toastQueue.push(newToast);
              // Keep max 5 toasts
              if (state.toastQueue.length > 5) {
                state.toastQueue = state.toastQueue.slice(-5);
              }
            });

            // Auto-dismiss
            setTimeout(() => {
              get().dismissToast(id);
            }, newToast.duration);
          },

          /**
           * Dismiss a toast
           */
          dismissToast: (id) => {
            set((state) => {
              state.toastQueue = state.toastQueue.filter((t) => t.id !== id);
            });
          },

          /**
           * Clear all toasts
           */
          clearToasts: () => {
            set((state) => {
              state.toastQueue = [];
            });
          },

          /**
           * Set theme
           */
          setTheme: (theme) => {
            set((state) => {
              state.theme = theme;
            });
          },

          /**
           * Set panel width
           */
          setPanelWidth: (side, width) => {
            set((state) => {
              if (side === 'left') {
                state.leftPanelWidth = width;
              } else {
                state.rightPanelWidth = width;
              }
            });
          },
        }),
        {
          name: 'agro-veles-ui',
          partialize: (state) => ({
            sidebarOpen: state.sidebarOpen,
            sidebarCollapsed: state.sidebarCollapsed,
            theme: state.theme,
            rightPanelWidth: state.rightPanelWidth,
            leftPanelWidth: state.leftPanelWidth,
          }),
        }
      )
    ),
    { name: 'UIStore' }
  )
);
```

### stores/auth.store.ts

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { User, AuthTokens, LoginCredentials } from '@/types';

/**
 * Auth store state interface
 */
interface AuthState {
  // Data
  user: User | null;
  tokens: AuthTokens | null;
  
  // State
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
  clearError: () => void;
}

/**
 * Auth store
 */
export const useAuthStore = create<AuthState>()(
  devtools(
    immer(
      persist(
        (set, get) => ({
          // Initial state
          user: null,
          tokens: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,

          /**
           * Login user
           */
          login: async (credentials) => {
            set((state) => {
              state.isLoading = true;
              state.error = null;
            });

            try {
              // API call would go here
              // const response = await api.login(credentials);
              
              // Simulated for now
              await new Promise((resolve) => setTimeout(resolve, 1000));
              
              set((state) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                // state.user = response.user;
                // state.tokens = response.tokens;
              });
            } catch (error) {
              set((state) => {
                state.isLoading = false;
                state.error = error instanceof Error ? error.message : 'Login failed';
              });
            }
          },

          /**
           * Logout user
           */
          logout: () => {
            // API call to invalidate token would go here
            
            set((state) => {
              state.user = null;
              state.tokens = null;
              state.isAuthenticated = false;
              state.error = null;
            });
          },

          /**
           * Refresh access token
           */
          refreshToken: async () => {
            const { tokens } = get();
            if (!tokens?.refreshToken) return;

            try {
              // API call would go here
              // const response = await api.refreshToken(tokens.refreshToken);
              
              set((state) => {
                // state.tokens = response.tokens;
              });
            } catch (error) {
              // Token refresh failed, logout
              get().logout();
            }
          },

          /**
           * Update user data
           */
          updateUser: (userData) => {
            set((state) => {
              if (state.user) {
                Object.assign(state.user, userData);
              }
            });
          },

          /**
           * Clear error
           */
          clearError: () => {
            set((state) => {
              state.error = null;
            });
          },
        }),
        {
          name: 'agro-veles-auth',
          partialize: (state) => ({
            user: state.user,
            tokens: state.tokens,
            isAuthenticated: state.isAuthenticated,
          }),
        }
      )
    ),
    { name: 'AuthStore' }
  )
);
```

### stores/index.ts

```typescript
/**
 * Store exports
 */
export { useCalculatorStore } from './calculator.store';
export { useOrderBookStore } from './orderbook.store';
export { useUIStore } from './ui.store';
export { useAuthStore } from './auth.store';

/**
 * Store types exports
 */
export type { CalculatorState } from './calculator.store';
export type { OrderBookState } from './orderbook.store';
export type { UIState } from './ui.store';
export type { AuthState } from './auth.store';
```

---

## 3. Store Integration Hooks

### hooks/useStoreHydration.ts

```typescript
import { useEffect, useState } from 'react';

/**
 * Hook to check if Zustand stores are hydrated from storage
 */
export function useStoreHydration() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Small delay to ensure persist middleware has run
    const timer = setTimeout(() => {
      setIsHydrated(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return isHydrated;
}
```

### hooks/useSyncedCalculator.ts

```typescript
import { useEffect } from 'react';
import { useCalculatorStore } from '@/stores/calculator.store';
import { useOrderBookStore } from '@/stores/orderbook.store';

/**
 * Hook to sync calculator with selected order from order book
 */
export function useSyncedCalculator() {
  const calculator = useCalculatorStore();
  const { selectedOrder } = useOrderBookStore();

  useEffect(() => {
    if (selectedOrder) {
      // Sync order data to calculator
      calculator.setPrice('with', selectedOrder.price);
      
      if (selectedOrder.logistics) {
        calculator.setLogistics(
          selectedOrder.logistics.distance,
          selectedOrder.logistics.tariff
        );
      }
    }
  }, [selectedOrder, calculator]);

  return calculator;
}
```
