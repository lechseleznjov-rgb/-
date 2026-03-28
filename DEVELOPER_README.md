# AGRO VELES — Developer README

## Быстрый старт разработки

### 1. Инициализация проекта

```bash
# Создайте проект с shadcn
echo "my-app" | npx shadcn@latest init --template next --base-color neutral

# Перейдите в папку проекта
cd my-app

# Установите зависимости
npm install zustand @tanstack/react-query react-hook-form zod @hookform/resolvers
npm install @fontsource/inter @fontsource/jetbrains-mono
npm install -D @types/node

# Установите shadcn компоненты
npx shadcn add button input card badge select tabs separator
npx shadcn add scroll-area skeleton tooltip label switch checkbox
n```

### 2. Копирование файлов

Скопируйте файлы из этого архива в ваш проект:

```
# CSS и конфиги
cp globals.css app/globals.css
cp tailwind.config.ts tailwind.config.ts

# Типы (создайте папку types/)
mkdir -p types
cp code-examples.tsx types/index.ts  # Возьмите только типы

# Мок-данные
mkdir -p lib
cp mock-data.ts lib/mock-data.ts

# Валидация
cp validation-schemas.ts lib/validations.ts
```

### 3. Настройка шрифтов

```typescript
// app/layout.tsx
import { Inter, JetBrains_Mono } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-mono',
});

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
```

### 4. Структура проекта

```
my-app/
├── app/
│   ├── (dashboard)/
│   │   ├── page.tsx           # Главная страница
│   │   └── layout.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                    # shadcn компоненты
│   ├── calculator/            # Компоненты калькулятора
│   ├── orderbook/             # Компоненты стаканов
│   └── shared/                # Общие компоненты
├── hooks/                     # Кастомные хуки
├── lib/
│   ├── calculations/          # Калькуляторы (сюда calculatorEngine.ts)
│   ├── validations.ts         # Zod схемы
│   ├── mock-data.ts           # Мок-данные
│   └── utils.ts
├── stores/                    # Zustand stores
├── types/                     # TypeScript типы
└── public/
```

### 5. Создание stores

```typescript
// stores/calculator.store.ts
'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CalculatorStore {
  // ... (см. code-examples.tsx)
}

export const useCalculatorStore = create<CalculatorStore>()(
  persist(
    (set) => ({
      // ...
    }),
    { name: 'calculator-storage' }
  )
);
```

### 6. Интеграция calculatorEngine.ts

```typescript
// lib/calculations/calculatorEngine.ts
// ⬇️ ВАШ ФАЙЛ ДОЛЖЕН БЫТЬ ЗДЕСЬ

// lib/calculations/index.ts
export * from './calculatorEngine';

// hooks/useCalculation.ts
import { useCalculatorStore } from '@/stores/calculator.store';
import { calculateMargins, resolveCalculatorInputs } from '@/lib/calculations';

export function useCalculation() {
  const { inputs, setResults } = useCalculatorStore();
  
  const calculate = () => {
    const resolved = resolveCalculatorInputs(inputs);
    const results = calculateMargins(resolved);
    setResults(results);
  };
  
  return { calculate };
}
```

### 7. Запуск проекта

```bash
npm run dev
```

Откройте http://localhost:3000

---

## Архитектура

### Data Flow

```
User Input → Form (react-hook-form) → Zod Validation → Zustand Store
                                               ↓
Calculator Engine (calculatorEngine.ts) → Results → UI Display
        ↓
Order Card Click → Auto-fill Form → Recalculate
```

### Key Components

| Компонент | Описание |
|-----------|----------|
| `CalculatorContainer` | Главный контейнер калькулятора |
| `ModeSelector` | Переключатель Трейдер/Агент |
| `PriceSection` | Поля цен с НДС/без НДС |
| `ResultsPanel` | Панель результатов |
| `OrderBook` | Стакан предложений/запросов |
| `OrderCard` | Карточка ордера |

### State Management

```
Zustand Stores:
├── calculator.store.ts    # Состояние калькулятора
├── orderbook.store.ts     # Состояние стаканов
├── ui.store.ts           # UI состояние
└── auth.store.ts         # Авторизация
```

---

## Бизнес-логика

### Фиксированные параметры

```typescript
const BUSINESS_PARAMS = {
  GOODS_VAT_RATE: 0.1,        // 10% НДС на товар
  LOGISTICS_VAT_RATE: 0.22,   // 22% НДС на логистику
  FINANCE_ANNUAL_RATE: 0.18,  // 18% годовых
  LOGISTICS_RATE_PER_KM: 3.5, // ₽/км
};
```

### Режимы работы

| Режим | Описание |
|-------|----------|
| `trader` | Трейдер (свои сделки) |
| `agent` | Агент (сделки от имени клиента) |

### Налоговые режимы

| Режим | НДС | Описание |
|-------|-----|----------|
| `osno` | 20% | Общая система налогообложения |
| `usn` | — | Упрощённая система (НДС не к вычету) |

---

## Тестирование

### Unit Tests

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

```typescript
// tests/calculator.test.ts
import { describe, it, expect } from 'vitest';
import { calculateMargins } from '@/lib/calculations';

describe('Calculator', () => {
  it('calculates margin correctly', () => {
    const inputs = {
      sellerPrice: 15000,
      buyerPrice: 17000,
      volume: 100,
      // ...
    };
    const results = calculateMargins(inputs);
    expect(results.marginPerTon).toBe(2000);
  });
});
```

### E2E Tests

```bash
npm install -D @playwright/test
npx playwright install
```

---

## Полезные команды

```bash
# Запуск dev сервера
npm run dev

# Сборка
npm run build

# Линтинг
npm run lint

# Типизация
npx tsc --noEmit

# Тесты
npm test
```

---

## Документация

Все детальные документы находятся в папке `/mnt/okcomputer/output/`:

| Файл | Описание |
|------|----------|
| `AGRO_VELES_HANDOFF.md` | Полный handoff документ |
| `agro-veles-design-system.md` | Дизайн-система |
| `agro-veles-ux-ui-architecture.md` | UX/UI спецификация |
| `agro-veles-architecture/` | Архитектура проекта |
| `code-examples.tsx` | Примеры кода |
| `mock-data.ts` | Мок-данные |
| `validation-schemas.ts` | Zod схемы |

---

## Поддержка

По вопросам обращайтесь к команде проектирования AGRO VELES.
