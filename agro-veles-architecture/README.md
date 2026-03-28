# AGRO VELES - Frontend Architecture

## Premium Agro Trading Platform - Полная архитектура Frontend

---

## 📁 Структура документации

```
agro-veles-architecture/
├── README.md                    # Этот файл - обзор
├── PROJECT_STRUCTURE.md         # Структура папок и файлов
├── CODE_EXAMPLES.md            # Примеры кода компонентов
├── TYPES_AND_STORES.md         # TypeScript типы и Zustand stores
├── SETUP_GUIDE.md              # Инструкция по настройке
└── ARCHITECTURE_OVERVIEW.md    # Архитектурные диаграммы
```

---

## 🎯 Быстрый старт

### 1. Инициализация проекта

```bash
# Создать проект с shadcn
echo "my-app" | npx shadcn@latest init --yes --template next --base-color stone

# Установить зависимости
cd my-app
npm install zustand immer @tanstack/react-query @tanstack/react-virtual
npm install react-hook-form @hookform/resolvers zod axios date-fns

# Установить компоненты shadcn
npx shadcn add button card input select badge tabs form label
```

### 2. Скопировать структуру

Создайте папки согласно `PROJECT_STRUCTURE.md` и скопируйте код из `CODE_EXAMPLES.md` и `TYPES_AND_STORES.md`.

### 3. Запуск

```bash
npm run dev
```

---

## 🏗️ Архитектура в двух словах

```
┌─────────────────────────────────────────────────────────────────┐
│                        AGRO VELES                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│   │ Калькулятор  │  │   Стаканы    │  │   Shared     │         │
│   │   (Левая)    │  │   (Правая)   │  │ Components   │         │
│   └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
│          │                 │                 │                  │
│          └─────────────────┴─────────────────┘                  │
│                            │                                    │
│                    ┌───────┴───────┐                           │
│                    │  Zustand      │                           │
│                    │  Stores       │                           │
│                    └───────┬───────┘                           │
│                            │                                    │
│                    ┌───────┴───────┐                           │
│                    │  React Query  │                           │
│                    │  (API + Cache)│                           │
│                    └───────────────┘                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Ключевые компоненты

### Калькулятор сделок

| Компонент | Назначение |
|-----------|------------|
| `CalculatorContainer` | Главный контейнер |
| `CalculatorForm` | Форма с react-hook-form |
| `ModeSelector` | Выбор trader/agent |
| `TaxSelector` | Выбор ОСНО/УСН |
| `PriceSection` | Поля цен с НДС/без НДС |
| `LogisticsSection` | Расстояние и тариф |
| `FinanceSection` | Постоплата и ставка |
| `ResultsPanel` | Результаты расчёта |

### Стаканы (Order Books)

| Компонент | Назначение |
|-----------|------------|
| `OrderBookContainer` | Контейнер для двух стаканов |
| `OrderBook` | Один стакан (offers/requests) |
| `OrderBookHeader` | Заголовок со статистикой |
| `OrderFilters` | Фильтры по культурам, регионам |
| `OrderSearch` | Поиск по ордерам |
| `OrderSort` | Сортировка |
| `OrderList` | Виртуализированный список |
| `OrderCard` | Карточка ордера |

---

## 🗄️ State Management

### Zustand Stores

```typescript
// Calculator - все поля формы и результаты
useCalculatorStore()
  ├── mode: 'trader' | 'agent'
  ├── taxMode: 'osno' | 'usn'
  ├── priceWithVAT, priceWithoutVAT
  ├── distance, tariff
  ├── paymentDays, financingRate
  └── results: CalculationResults

// OrderBook - данные стаканов
useOrderBookStore()
  ├── offers: Order[]
  ├── requests: Order[]
  ├── filters: OrderFilters
  ├── sort: OrderSort
  └── selectedOrder: Order | null

// UI - интерфейс
useUIStore()
  ├── sidebarOpen: boolean
  ├── activeModal: string | null
  └── toastQueue: Toast[]

// Auth - авторизация
useAuthStore()
  ├── user: User | null
  ├── tokens: AuthTokens | null
  └── isAuthenticated: boolean
```

---

## 🔄 Data Flow

```
Пользователь вводит цену
        ↓
React Hook Form (валидация Zod)
        ↓
Zustand Store (сохранение)
        ↓
Calculation Engine (расчёт)
        ↓
Results Panel (отображение)
```

---

## 🚀 Performance

| Оптимизация | Реализация |
|-------------|------------|
| Мемоизация | `memo()`, `useMemo()`, `useCallback()` |
| Виртуализация | `@tanstack/react-virtual` для списков |
| Code Splitting | `lazy()` для тяжёлых компонентов |
| Кэширование | React Query с 30s stale time |
| Persist | localStorage для настроек |

---

## 📁 Генерация структуры проекта

```bash
# Создать все папки
mkdir -p app/(auth)/login app/(dashboard) app/api
mkdir -p components/calculator components/orderbook components/shared/{forms,feedback,data,layout} components/providers
mkdir -p hooks lib/{api,calculations,validations} stores/types types
mkdir -p public/images styles

# Создать базовые файлы
touch components/calculator/index.ts components/orderbook/index.ts components/shared/index.ts
```

---

## 🔧 Технологический стек

| Категория | Технология |
|-----------|------------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| State | Zustand + Immer |
| Forms | React Hook Form + Zod |
| API | React Query + Axios |
| Virtualization | @tanstack/react-virtual |
| Icons | Lucide React |
| Dates | date-fns |

---

## 📋 Чеклист внедрения

- [ ] Инициализировать проект Next.js + shadcn
- [ ] Установить все зависимости
- [ ] Создать структуру папок
- [ ] Настроить TypeScript конфиг
- [ ] Настроить Tailwind конфиг
- [ ] Создать типы (enums, interfaces)
- [ ] Реализовать Zustand stores
- [ ] Создать API client
- [ ] Реализовать Calculator компоненты
- [ ] Реализовать OrderBook компоненты
- [ ] Добавить формы и валидацию
- [ ] Настроить React Query
- [ ] Добавить WebSocket для real-time
- [ ] Оптимизировать производительность
- [ ] Написать тесты

---

## 📚 Полезные ссылки

- [Next.js Docs](https://nextjs.org/docs)
- [Zustand Docs](https://docs.pmnd.rs/zustand)
- [React Query Docs](https://tanstack.com/query/latest)
- [shadcn/ui Docs](https://ui.shadcn.com)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## 📝 Лицензия

Private - AGRO VELES Trading Platform

---

## 👥 Команда

- Frontend Architect: [Your Name]
- Backend Team: [Team]
- Product Owner: [PO]

---

**Создано для AGRO VELES - Premium Agro Trading Platform**
