# AGRO VELES — HANDOFF DOCUMENT
## Premium Agro Trading Platform — Полная спецификация для разработки

**Версия:** 1.0  
**Дата:** 27.03.2026  
**Статус:** Готово к реализации

---

## СОДЕРЖАНИЕ

1. [Краткий вывод по исследованию](#1-краткий-вывод-по-исследованию)
2. [Что меняется в новой версии](#2-что-меняется-в-новой-версии)
3. [Полная структура экрана](#3-полная-структура-экрана)
4. [UX-логика по блокам](#4-ux-логика-по-блокам)
5. [UI-спецификация](#5-ui-спецификация)
6. [Архитектура проекта](#6-архитектура-проекта)
7. [Список компонентов](#7-список-компонентов)
8. [Типы данных](#8-типы-данных)
9. [State Management](#9-state-management)
10. [Интеграция calculatorEngine.ts](#10-интеграция-calculatorenginets)
11. [Пошаговый план реализации](#11-пошаговый-план-реализации)
12. [Starter snippets](#12-starter-snippets)
13. [Prompt для Kimi Code](#13-prompt-для-kimi-code)
14. [Риски и узкие места](#14-риски-и-узкие-места)
15. [Рекомендации по развитию](#15-рекомендации-по-развитию)

---

## 1. КРАТКИЙ ВЫВОД ПО ИССЛЕДОВАНИЮ

### 1.1 Оценка текущего решения: 6.5/10

**Сильные стороны:**
- ✅ Корректные налоговые расчёты ОСНО/УСН с real-time пересчётом
- ✅ Двойная роль (Трейдер/Агент) покрывает 2 ключевых сегмента
- ✅ Цветовые индикаторы 🟢🟡🔴 — интуитивно без объяснений
- ✅ Telegram Mini App — правильный выбор платформы для ЦА
- ✅ Интеграция карточек с калькулятором через кнопку "Рассчитать"
- ✅ Финансирование/постоплата — решает реальную боль кэш-гэпа

**Критические проблемы:**
- ❌ Нет валидации ввода — отрицательная маржа при частичном вводе путает пользователей
- ❌ Плохая визуальная иерархия результатов — 7 метрик одинаковым шрифтом
- ❌ Нет индикации активных фильтров
- ❌ Не работает "Перейти в Яндекс Карты"

**Барьеры масштабирования:**
- Только Telegram (зависимость от платформы)
- Нет пользовательских аккаунтов (нет CRM, персонализации)
- Нет аналитики (слепота к поведению)
- Нет API (нет интеграций с 1С)

---

## 2. ЧТО МЕНЯЕТСЯ В НОВОЙ ВЕРСИИ

### 2.1 Структурные изменения

| Было | Станет |
|------|--------|
| Калькулятор + карточки вперемешку | Чёткое разделение: Калькулятор (слева) + 2 стакана (справа) |
| Одна лента "Предложения" | Два независимых стакана: "Наши предложения" и "Наши запросы" |
| Результаты внизу страницы | Фиксированная панель результатов |
| Только Telegram Mini App | Standalone веб-приложение (PWA-ready) |

### 2.2 UX-улучшения

| Проблема | Решение |
|----------|---------|
| Отрицательная маржа при частичном вводе | Placeholder'ы + скрывать результаты до полного ввода |
| 7 метрик без иерархии | KPI-first: крупно Маржа % и Общая маржа, остальное в expandable |
| Нет активных фильтров | Визуальное выделение + chip'ы активных фильтров |
| Перегруженный калькулятор | Группировка в collapsible секции |

### 2.3 Визуальные изменения

- Сохранена тёмная тема с зелёными акцентами
- Добавлены светлые зоны для контраста
- Увеличены отступы (больше воздуха)
- Улучшена типографика (JetBrains Mono для цифр)
- Добавлены состояния hover/active для всех интерактивных элементов

---

## 3. ПОЛНАЯ СТРУКТУРА ЭКРАНА

### 3.1 Desktop Layout (1440px+)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ HEADER (56px)                                                               │
│ [Logo] AGRO VELES MANAGEMENT                    [User] [Notifications]     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────┐  ┌─────────────────────────────────────┐  │
│  │                             │  │  TAB BAR: [Предложения N] [Запросы N]│  │
│  │   КАЛЬКУЛЯТОР (520px)       │  ├─────────────────────────────────────┤  │
│  │                             │  │                                     │  │
│  │  ┌─────────────────────┐   │  │  TOOLBAR: [🔍] [Фильтры ▼] [Сорт ▼] │  │
│  │  │ Mode: [Трейдер|Агент│   │  │                                     │  │
│  │  └─────────────────────┘   │  │  ┌─────────────────────────────┐   │  │
│  │                             │  │  │ 🟢 Пшеница 3 кл.    [Расч]  │   │  │
│  │  ┌─────────────────────┐   │  │  │ ПРОДАЁМ · 16 500 ₽/т с НДС  │   │  │
│  │  │ PRICE SECTION       │   │  │  │ Краснодарский край · 500 т  │   │  │
│  │  │ Продавец: [____] ₽/т│   │  │  └─────────────────────────────┘   │  │
│  │  │ [с НДС|без НДС]     │   │  │                                     │  │
│  │  │ [ОСНО|УСН]          │   │  │  ┌─────────────────────────────┐   │  │
│  │  │ Покупатель: [____]  │   │  │  │ 🟡 Подсолнечник       [Расч]│   │  │
│  │  └─────────────────────┘   │  │  │ ПРОДАЁМ · 39 000 ₽/т без НДС│   │  │
│  │                             │  │  │ Ростовская обл. · 200 т     │   │  │
│  │  ┌─────────────────────┐   │  │  └─────────────────────────────┘   │  │
│  │  │ LOGISTICS SECTION   │   │  │                                     │  │
│  │  │ (collapsible)       │   │  │  ┌─────────────────────────────┐   │  │
│  │  └─────────────────────┘   │  │  │ 🟢 Кукуруза           [Расч]│   │  │
│  │                             │  │  │ ...                         │   │  │
│  │  ┌─────────────────────┐   │  │  └─────────────────────────────┘   │  │
│  │  │ FINANCE SECTION     │   │  │                                     │  │
│  │  │ (collapsible)       │   │  │           ...                       │  │
│  │  └─────────────────────┘   │  │                                     │  │
│  │                             │  │                                     │  │
│  └─────────────────────────────┘  └─────────────────────────────────────┘  │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ RESULTS BAR (64px) — FIXED BOTTOM                                           │
│ Маржа/т: —  │  Общая маржа: —  │  Маржа %: —  │  Стоимость денег: —  [📧]  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Tablet Layout (768px - 1024px)

```
┌─────────────────────────────────────────┐
│ HEADER (52px)                           │
├─────────────────────────────────────────┤
│ TAB NAVIGATION: [📊] [📋] [🔍]         │
├─────────────────────────────────────────┤
│                                         │
│  Активный таб занимает всю ширину      │
│                                         │
│  [Калькулятор] или [Предложения]       │
│                                         │
├─────────────────────────────────────────┤
│ RESULTS BAR (56px)                      │
└─────────────────────────────────────────┘
```

### 3.3 Mobile Layout (< 768px)

```
┌─────────────────────────┐
│ HEADER (48px)           │
├─────────────────────────┤
│                         │
│  Активный экран         │
│                         │
├─────────────────────────┤
│ BOTTOM NAV (56px)       │
│ [📊] [📋] [⚙️]         │
│ Кальк  Предл  Меню     │
└─────────────────────────┘
```

---

## 4. UX-ЛОГИКА ПО БЛОКАМ

### 4.1 Калькулятор (левая панель)

**Структура секций (сверху вниз):**

| Секция | Состояние | Приоритет |
|--------|-----------|-----------|
| **Deal Mode** | Всегда открыта | P0 |
| **Price Section** | Раскрыта по умолчанию | P0 |
| **Volume Section** | Раскрыта по умолчанию | P0 |
| **Logistics Section** | Сворачиваемая | P1 |
| **Finance Section** | Сворачиваемая | P1 |
| **Partner Section** | Сворачиваемая | P2 |

**Логика НДС:**
- Toggle [с НДС]/[без НДС] рядом с каждым полем цены
- Налоговый режим [ОСНО]/[УСН] показывается только при "с НДС" у продавца
- Автоматический пересчёт при переключении

**Валидация:**
- Поля показывают placeholder до ввода
- Результаты скрыты до заполнения обязательных полей
- Ошибки показываются под полями (не блокируют ввод)

### 4.2 Стаканы (правая панель)

**Структура:**
```
OrderBook
├── Header (title + count + total volume)
├── Toolbar (search + filters + sort + view toggle)
├── Filter Chips (активные фильтры)
├── Content (scrollable)
│   └── OrderCard[]
└── Footer (pagination / load more)
```

**Карточка ордера:**
```
┌────────────────────────────────────────┐
│ 🟢 Пшеница 3 кл.            [РАССЧИТАТЬ] │
│ ПРОДАЁМ · 16 500 ₽/т с НДС              │
│ Краснодарский край · 500 т · Краснодар  │
│ [Зерно] [Активно] · 2 часа назад        │
└────────────────────────────────────────┘
```

**Фильтры:**
- Категории: Все / Зерновые / Масличные / Бобовые
- Статус: Активные / На паузе / Закрытые
- Регион: Dropdown с поиском
- Цена: Min/Max inputs
- Объём: Min/Max inputs

### 4.3 Панель результатов

**Всегда видно:**
- Маржа на тонну (до налога на прибыль, без НДС)
- Общая маржа (чистая)
- Маржа % (чистая)
- Стоимость денег

**По клику (expandable):**
- Валовая маржа
- НДС к уплате
- Детальный breakdown

---

## 5. UI-СПЕЦИФИКАЦИЯ

### 5.1 Цветовая система

```css
/* Фоны */
--bg-primary: #0D1117;      /* Основной фон */
--bg-secondary: #161B22;    /* Вторичный фон */
--bg-elevated: #21262D;     /* Карточки */
--bg-light-zone: #F6F8FA;   /* Светлые зоны */

/* Текст */
--text-primary: #F0F6FC;
--text-secondary: #8B949E;
--text-muted: #6E7681;

/* Акценты */
--brand-400: #3FB950;       /* Основной зелёный */
--brand-500: #2EA043;       /* Primary */
--brand-600: #238636;       /* Hover */

/* Статусы */
--success: #3FB950;
--warning: #D29922;
--danger: #F85149;
--info: #58A6FF;
```

### 5.2 Типографика

```css
/* Шрифты */
--font-heading: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', SF Mono, monospace;

/* Размеры */
--text-h1: 32px / 2rem;     /* Заголовок страницы */
--text-h2: 24px / 1.5rem;   /* Заголовок секции */
--text-h3: 20px / 1.25rem;  /* Подзаголовок */
--text-body: 14px / 0.875rem;
--text-small: 12px / 0.75rem;
```

### 5.3 Spacing

```css
/* Базовый unit: 4px */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
```

### 5.4 Компоненты

#### Кнопки

```
Primary:   bg-[#2EA043] hover:bg-[#238636] text-white
Secondary: bg-[#21262D] border border-[#30363D] hover:bg-[#2D333B]
Ghost:     bg-transparent hover:bg-[#21262D]
Danger:    bg-[#DA3633] hover:bg-[#B62318]

Sizes:
- sm: h-8 px-3 text-sm
- md: h-10 px-4 text-sm
- lg: h-12 px-6 text-base
```

#### Инпуты

```
Default:   bg-[#0D1117] border-[#30363D] text-[#F0F6FC]
Focus:     border-[#3FB950] ring-1 ring-[#3FB950]
Error:     border-[#F85149] ring-1 ring-[#F85149]
Disabled:  opacity-50 cursor-not-allowed

Sizes:
- sm: h-8 px-3
- md: h-10 px-4
- lg: h-12 px-4
```

#### Карточки

```
bg-[#21262D] 
border border-[#30363D] 
rounded-lg (8px)
p-4
hover:border-[#3FB950] transition-colors
```

---

## 6. АРХИТЕКТУРА ПРОЕКТА

### 6.1 Структура папок

```
agro-veles/
├── app/                                    # Next.js App Router
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── page.tsx                       # Главная страница
│   │   ├── layout.tsx
│   │   └── loading.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                               # shadcn/ui
│   ├── calculator/                       # Калькулятор
│   │   ├── CalculatorContainer.tsx
│   │   ├── CalculatorForm.tsx
│   │   ├── ModeSelector.tsx
│   │   ├── TaxSelector.tsx
│   │   ├── PriceSection.tsx
│   │   ├── LogisticsSection.tsx
│   │   ├── FinanceSection.tsx
│   │   ├── ResultsPanel.tsx
│   │   └── hooks/useCalculator.ts
│   ├── orderbook/                        # Стаканы
│   │   ├── OrderBookContainer.tsx
│   │   ├── OrderBook.tsx
│   │   ├── OrderBookHeader.tsx
│   │   ├── OrderList.tsx
│   │   ├── OrderCard.tsx
│   │   ├── OrderFilters.tsx
│   │   ├── OrderSearch.tsx
│   │   └── hooks/useOrderBook.ts
│   └── shared/                           # Общие
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       ├── DataTable/
│       └── forms/
├── hooks/                                # Глобальные хуки
├── lib/
│   ├── api/                             # API layer
│   ├── calculations/                    # Калькуляторы
│   ├── validations/                     # Zod схемы
│   └── utils.ts
├── stores/                              # Zustand stores
│   ├── calculator.store.ts
│   ├── orderbook.store.ts
│   ├── ui.store.ts
│   └── auth.store.ts
├── types/                               # TypeScript types
│   ├── enums.ts
│   ├── calculator.types.ts
│   ├── orderbook.types.ts
│   └── common.types.ts
└── public/
```

### 6.2 Технологический стек

| Категория | Технология |
|-----------|------------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Forms | React Hook Form + Zod |
| State | Zustand |
| API | React Query (TanStack Query) |
| Icons | Lucide React |
| Fonts | Inter + JetBrains Mono |

---

## 7. СПИСОК КОМПОНЕНТОВ

### 7.1 Калькулятор (9 компонентов)

| Компонент | Описание |
|-----------|----------|
| CalculatorContainer | Главный контейнер, оркестратор |
| CalculatorForm | Форма с react-hook-form |
| ModeSelector | Переключатель Трейдер/Агент |
| TaxSelector | Выбор ОСНО/УСН |
| PriceSection | Поля цен с НДС/без НДС |
| LogisticsSection | Расстояние, тариф, стоимость |
| FinanceSection | Постоплата, ставка |
| ResultsPanel | Отображение результатов |
| useCalculator | Хук с логикой |

### 7.2 Стаканы (8 компонентов)

| Компонент | Описание |
|-----------|----------|
| OrderBookContainer | Контейнер для обоих стаканов |
| OrderBook | Один стакан |
| OrderBookHeader | Заголовок + статистика |
| OrderList | Список ордеров (virtualized) |
| OrderCard | Карточка ордера |
| OrderFilters | Панель фильтров |
| OrderSearch | Поиск |
| useOrderBook | Хук с логикой |

### 7.3 Общие (10+ компонентов)

| Компонент | Описание |
|-----------|----------|
| Header | Шапка |
| Sidebar | Боковая панель |
| DataTable | Таблица данных |
| FormField | Поле формы с лейблом |
| NumberInput | Числовой ввод |
| CurrencyInput | Ввод валюты |
| Badge | Бейдж статуса |
| EmptyState | Пустое состояние |
| LoadingSpinner | Спиннер загрузки |
| ErrorBoundary | Обработка ошибок |

---

## 8. ТИПЫ ДАННЫХ

### 8.1 Enums

```typescript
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
}
```

### 8.2 Calculator Types

```typescript
interface CalculatorInputs {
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
  tariff: number | null;
  paymentDays: number;
  financingRate: number;
  useAgrovelesLogistics: boolean;
  proposeAgroveles: boolean;
}

interface CalculationResults {
  marginPerTon: number;
  totalMargin: number;
  marginPercent: number;
  financingCost: number;
  grossMargin: number;
  vatPayable: number;
  logisticsCost: number;
}
```

### 8.3 Order Types

```typescript
interface Order {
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

interface OrderFilters {
  type?: OrderType;
  status?: OrderStatus;
  crop?: CropType;
  region?: string;
  minPrice?: number;
  maxPrice?: number;
  minVolume?: number;
  maxVolume?: number;
  search?: string;
}
```

---

## 9. STATE MANAGEMENT

### 9.1 Zustand Stores

```typescript
// Calculator Store
interface CalculatorStore {
  inputs: CalculatorInputs;
  results: CalculationResults | null;
  savedCalculations: SavedCalculation[];
  setInput: (key: keyof CalculatorInputs, value: any) => void;
  calculate: () => void;
  saveCalculation: (name: string) => void;
  loadCalculation: (id: string) => void;
}

// OrderBook Store
interface OrderBookStore {
  offers: Order[];
  requests: Order[];
  filters: OrderFilters;
  sort: { field: string; direction: 'asc' | 'desc' };
  isLoading: boolean;
  setFilter: (filter: Partial<OrderFilters>) => void;
  setSort: (sort: { field: string; direction: 'asc' | 'desc' }) => void;
  fillCalculator: (order: Order) => void;
}

// UI Store
interface UIStore {
  sidebarOpen: boolean;
  activeModal: string | null;
  toasts: Toast[];
  toggleSidebar: () => void;
  openModal: (name: string) => void;
  closeModal: () => void;
}
```

### 9.2 Data Flow

```
User Input → Form State → Validation → Calculator Engine → Results
                                              ↓
Order Card Click → Auto-fill Form → Recalculate → Update Results
```

---

## 10. ИНТЕГРАЦИЯ CALCULATORENGINE.TS

### ⚠️ ВАЖНО

Файл `calculatorEngine.ts` является **источником истины** по бизнес-логике. 

**Нельзя:**
- Выдумывать новые формулы
- Ломать существующую бизнес-логику
- Подменять ключевые расчёты

**Нужно взять из calculatorEngine.ts:**
- Типы и интерфейсы
- dealMode: trader / agent
- sellerTaxMode: osno / usn
- VAT и финансовые настройки
- resolveCalculatorInputs
- calculateMargins
- buildCalculationSnapshot
- Расчёт логистики
- Поля формы, конфиги, снапшоты

### 10.1 Фиксированные бизнес-параметры

```typescript
const BUSINESS_PARAMS = {
  GOODS_VAT_RATE: 0.1,        // 10% НДС на товар
  LOGISTICS_VAT_RATE: 0.22,   // 22% НДС на логистику
  FINANCE_ANNUAL_RATE: 0.18,  // 18% годовых
  LOGISTICS_RATE_PER_KM: 3.5, // ₽/км
} as const;
```

### 10.2 Интеграция

```typescript
// lib/calculations/index.ts
import { 
  resolveCalculatorInputs,
  calculateMargins,
  buildCalculationSnapshot,
  BUSINESS_PARAMS 
} from './calculatorEngine';

export function useCalculationEngine(formData: CalculatorFormData) {
  const resolved = resolveCalculatorInputs(formData);
  const results = calculateMargins(resolved);
  const snapshot = buildCalculationSnapshot(resolved, results);
  
  return { resolved, results, snapshot };
}
```

---

## 11. ПОШАГОВЫЙ ПЛАН РЕАЛИЗАЦИИ

### Этап 1: Подготовка (4 часа)
- [ ] Инициализация проекта: `npx shadcn@latest init --template next`
- [ ] Установка зависимостей
- [ ] Настройка Tailwind конфига
- [ ] Настройка шрифтов
- [ ] Создание базовой структуры папок

### Этап 2: Дизайн-система (6 часов)
- [ ] CSS variables (colors, spacing, typography)
- [ ] Базовые компоненты (Button, Input, Card)
- [ ] Типографика компоненты
- [ ] Иконки (Lucide)

### Этап 3: Типы и State (4 часа)
- [ ] Enums
- [ ] TypeScript interfaces
- [ ] Zustand stores (без логики)
- [ ] Zod схемы валидации

### Этап 4: Калькулятор — UI (8 часов)
- [ ] CalculatorContainer
- [ ] ModeSelector
- [ ] TaxSelector
- [ ] PriceSection
- [ ] LogisticsSection
- [ ] FinanceSection
- [ ] ResultsPanel

### Этап 5: Калькулятор — Логика (6 часов)
- [ ] Интеграция calculatorEngine.ts
- [ ] React Hook Form
- [ ] Валидация
- [ ] Расчёты
- [ ] Сохранение расчётов

### Этап 6: Стаканы — UI (8 часов)
- [ ] OrderBookContainer
- [ ] OrderBook
- [ ] OrderCard
- [ ] OrderFilters
- [ ] OrderSearch

### Этап 7: Стаканы — Логика (6 часов)
- [ ] Фильтрация
- [ ] Сортировка
- [ ] Поиск
- [ ] Интеграция с калькулятором

### Этап 8: Layout и Адаптив (6 часов)
- [ ] Desktop layout
- [ ] Tablet layout
- [ ] Mobile layout
- [ ] Bottom navigation

### Этап 9: Полировка (6 часов)
- [ ] Loading states
- [ ] Empty states
- [ ] Error handling
- [ ] Animations
- [ ] Accessibility

### Этап 10: Тестирование и Deploy (4 часов)
- [ ] Unit tests (критические пути)
- [ ] E2E tests (основные сценарии)
- [ ] Performance audit
- [ ] Deploy

**Итого: ~58 часов (7-8 рабочих дней)**

---

## 12. STARTER SNIPPETS

### 12.1 Инициализация проекта

```bash
# 1. Create project
npx shadcn@latest init --template next --base-color neutral

# 2. Install dependencies
npm install zustand @tanstack/react-query react-hook-form zod @hookform/resolvers
npm install -D @types/node

# 3. Add shadcn components
npx shadcn add button input card badge select tabs separator
npx shadcn add scroll-area skeleton tooltip

# 4. Install fonts
npm install @fontsource/inter @fontsource/jetbrains-mono
```

### 12.2 Tailwind Config

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-primary)",
        foreground: "var(--text-primary)",
        brand: {
          DEFAULT: "var(--brand-500)",
          hover: "var(--brand-600)",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "SF Mono", "monospace"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

### 12.3 CSS Variables

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Backgrounds */
  --bg-primary: #0D1117;
  --bg-secondary: #161B22;
  --bg-elevated: #21262D;
  
  /* Text */
  --text-primary: #F0F6FC;
  --text-secondary: #8B949E;
  --text-muted: #6E7681;
  
  /* Brand */
  --brand-400: #3FB950;
  --brand-500: #2EA043;
  --brand-600: #238636;
  
  /* Status */
  --success: #3FB950;
  --warning: #D29922;
  --danger: #F85149;
}

body {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Inter', system-ui, sans-serif;
}
```

### 12.4 Zustand Store (Calculator)

```typescript
// stores/calculator.store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CalculatorInputs, CalculationResults } from '@/types';

interface CalculatorStore {
  inputs: CalculatorInputs;
  results: CalculationResults | null;
  setInput: <K extends keyof CalculatorInputs>(
    key: K, 
    value: CalculatorInputs[K]
  ) => void;
  setResults: (results: CalculationResults) => void;
  reset: () => void;
}

const initialInputs: CalculatorInputs = {
  mode: 'trader',
  taxMode: 'osno',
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
```

### 12.5 React Hook Form + Zod

```typescript
// lib/validations/calculator.schema.ts
import { z } from 'zod';

export const calculatorSchema = z.object({
  mode: z.enum(['trader', 'agent']),
  taxMode: z.enum(['osno', 'usn']),
  sellerPrice: z.number().min(0).nullable(),
  sellerPriceWithVAT: z.boolean(),
  buyerPrice: z.number().min(0).nullable(),
  buyerPriceWithVAT: z.boolean(),
  otherCosts: z.number().min(0).nullable(),
  otherCostsWithVAT: z.boolean(),
  volume: z.number().min(0).nullable(),
  distance: z.number().min(0).nullable(),
  tariff: z.number().min(0).default(3.5),
  paymentDays: z.number().min(0).default(0),
  financingRate: z.number().min(0).default(18),
  useAgrovelesLogistics: z.boolean().default(false),
  proposeAgroveles: z.boolean().default(false),
});

export type CalculatorFormData = z.infer<typeof calculatorSchema>;
```

---

## 13. PROMPT ДЛЯ KIMI CODE

```
Создай premium agro trading platform на Next.js + TypeScript + Tailwind + shadcn/ui + Zustand.

СТРУКТУРА СТРАНИЦЫ:
- Левая часть (520px): Калькулятор сделок
- Правая часть (fluid): 2 стакана — "Наши предложения" и "Наши запросы"
- Низ: Фиксированная панель результатов

КАЛЬКУЛЯТОР:
- Переключатель Трейдер/Агент
- Поля: цена продавца, цена покупателя, прочие расходы (все с НДС/без НДС)
- Налоговый режим: ОСНО/УСН
- Объём в тоннах
- Логистика: расстояние, тариф, стоимость
- Финансирование: постоплата (дней), ставка %
- Результаты: маржа/т, общая маржа, маржа %, стоимость денег

СТАКАНЫ:
- Табы: Предложения / Запросы
- Фильтры: категория, статус, регион, цена, объём
- Поиск
- Карточки: культура, цена, объём, регион, статус, кнопка "Рассчитать"

ДИЗАЙН:
- Тёмная тема (#0D1117 фон)
- Зелёные акценты (#3FB950)
- Шрифты: Inter + JetBrains Mono для цифр
- Карточки: #21262D bg, border #30363D, rounded-lg

ТЕХНИЧЕСКИЕ ТРЕБОВАНИЯ:
- TypeScript strict mode
- Zustand для state management
- React Hook Form + Zod для форм
- shadcn/ui компоненты
- Responsive: desktop/tablet/mobile

НАЧНИ С:
1. Инициализации проекта
2. Настройки Tailwind + CSS variables
3. Создания типов (enums, interfaces)
4. Zustand stores
5. Базовых компонентов
6. Layout страницы
```

---

## 14. РИСКИ И УЗКИЕ МЕСТА

### 14.1 Критические риски

| Риск | Уровень | Решение |
|------|---------|---------|
| Неточности в калькуляторе | **CRITICAL** | Использовать decimal.js, тройная проверка формул |
| Неправильная формула комиссии | **CRITICAL** | Unit tests с известными значениями |
| Нарушение бизнес-логики calculatorEngine.ts | **CRITICAL** | Тщательный code review, тесты |

### 14.2 Высокие риски

| Риск | Решение |
|------|---------|
| Race conditions в стакане | Optimistic locking, версионирование |
| Недостаточная валидация | Zod схемы на клиенте и сервере |
| Производительность при 1000+ ордеров | Virtualization, pagination |

### 14.3 Performance Budget

| Метрика | Desktop | Mobile |
|---------|---------|--------|
| LCP | ≤ 2.5s | ≤ 4.0s |
| FID/INP | ≤ 100ms | ≤ 100ms |
| CLS | ≤ 0.1 | ≤ 0.1 |
| JS Bundle | ≤ 200KB gzip | ≤ 200KB gzip |

### 14.4 Edge Cases

- Нулевой объём
- Нулевая цена
- Очень большие числа (> 1B)
- Отрицательные значения
- Потеря соединения
- Некорректные данные от API

---

## 15. РЕКОМЕНДАЦИИ ПО РАЗВИТИЮ

### 15.1 Ближайшие улучшения (MVP+1)

1. **История расчётов**
   - Сохранение в LocalStorage
   - Список недавних расчётов
   - Восстановление из истории

2. **Экспорт**
   - PDF отчёт
   - Excel выгрузка
   - Отправка на email

3. **Улучшения калькулятора**
   - Автодополнение локаций
   - Интеграция с картами
   - Шаблоны расчётов

### 15.2 Среднесрочные (MVP+2)

1. **Пользовательские аккаунты**
   - Регистрация/авторизация
   - Профили компаний
   - Роли и права доступа

2. **Уведомления**
   - Push-уведомления
   - Email alerts
   - Telegram бот

3. **Аналитика**
   - Дашборд с KPI
   - История сделок
   - Отчёты

### 15.3 Долгосрочные

1. **API для интеграций**
   - REST API
   - WebSocket для real-time
   - Интеграция с 1C

2. **Масштабирование**
   - Микрофронтенды
   - CDN для статики
   - Кэширование

---

## ПРИЛОЖЕНИЯ

### A. Ссылки на детальные документы

Все детальные спецификации находятся в `/mnt/okcomputer/output/`:

| Файл | Описание |
|------|----------|
| `agro-veles-design-system.md` | Полная дизайн-система |
| `agro-veles-ux-ui-architecture.md` | UX/UI спецификация |
| `agro-veles-architecture/` | Архитектура проекта |
| `AGRO_VELES_QA_Performance_Review.md` | QA review |
| `AGRO_VELES_Test_Cases.md` | Тест-кейсы |

### B. Контакты и поддержка

Для вопросов по спецификации обращайтесь к команде проектирования.

---

**Документ подготовлен:** 27.03.2026  
**Версия:** 1.0  
**Статус:** Готов к реализации
