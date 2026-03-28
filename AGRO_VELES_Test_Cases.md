# Test Cases & Examples
## AGRO VELES - Premium Agro Trading Platform

---

## 1. Калькулятор Сделок - Test Cases

### 1.1 Базовые Расчеты

```typescript
// Test Suite: Deal Calculator Core

describe('DealCalculator - Basic Calculations', () => {
  
  it('TC-CALC-001: Расчет базовой стоимости без НДС', () => {
    const input = {
      quantity: 1000,      // kg
      pricePerUnit: 2.50,  // $/kg
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(2500.00);
    expect(result.vatAmount).toBe(0);
    expect(result.total).toBe(2500.00);
  });

  it('TC-CALC-002: Расчет с НДС 18%', () => {
    const input = {
      quantity: 500,
      pricePerUnit: 10.00,
      vatRate: 0.18,
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(5000.00);
    expect(result.vatAmount).toBe(900.00);
    expect(result.total).toBe(5900.00);
  });

  it('TC-CALC-003: Расчет с НДС 10%', () => {
    const input = {
      quantity: 100,
      pricePerUnit: 100.00,
      vatRate: 0.10,
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(10000.00);
    expect(result.vatAmount).toBe(1000.00);
    expect(result.total).toBe(11000.00);
  });

  it('TC-CALC-004: Расчет с комиссией платформы', () => {
    const input = {
      quantity: 2000,
      pricePerUnit: 5.00,
      platformFeeRate: 0.015, // 1.5%
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(10000.00);
    expect(result.platformFee).toBe(150.00);
    expect(result.total).toBe(10150.00);
  });

  it('TC-CALC-005: Расчет с доставкой', () => {
    const input = {
      quantity: 1000,
      pricePerUnit: 3.00,
      deliveryCost: 500.00,
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(3000.00);
    expect(result.deliveryCost).toBe(500.00);
    expect(result.total).toBe(3500.00);
  });

  it('TC-CALC-006: Полный расчет со всеми параметрами', () => {
    const input = {
      quantity: 5000,
      pricePerUnit: 4.50,
      vatRate: 0.18,
      platformFeeRate: 0.02,
      deliveryCost: 1200.00,
      insuranceRate: 0.005,
    };
    const result = calculateDeal(input);
    
    // Subtotal: 5000 * 4.50 = 22500
    // VAT: 22500 * 0.18 = 4050
    // Platform fee: 22500 * 0.02 = 450
    // Insurance: 22500 * 0.005 = 112.50
    // Delivery: 1200
    // Total: 22500 + 4050 + 450 + 112.50 + 1200 = 28312.50
    
    expect(result.subtotal).toBe(22500.00);
    expect(result.vatAmount).toBe(4050.00);
    expect(result.platformFee).toBe(450.00);
    expect(result.insurance).toBe(112.50);
    expect(result.deliveryCost).toBe(1200.00);
    expect(result.total).toBe(28312.50);
  });
});
```

### 1.2 Граничные Значения

```typescript
describe('DealCalculator - Edge Cases', () => {
  
  it('TC-CALC-007: Минимальное количество', () => {
    const input = {
      quantity: 0.001,
      pricePerUnit: 1000.00,
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(1.00);
  });

  it('TC-CALC-008: Максимальное количество', () => {
    const input = {
      quantity: 999999999,
      pricePerUnit: 0.01,
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(9999999.99);
  });

  it('TC-CALC-009: Нулевая цена', () => {
    const input = {
      quantity: 1000,
      pricePerUnit: 0,
    };
    
    expect(() => calculateDeal(input)).toThrow('Price must be positive');
  });

  it('TC-CALC-010: Очень маленькая цена', () => {
    const input = {
      quantity: 1000000,
      pricePerUnit: 0.0001,
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(100.00);
  });

  it('TC-CALC-011: Округление до 2 знаков', () => {
    const input = {
      quantity: 333.333,
      pricePerUnit: 1.111,
    };
    const result = calculateDeal(input);
    
    // 333.333 * 1.111 = 370.332963 → 370.33
    expect(result.subtotal).toBe(370.33);
  });

  it('TC-CALC-012: Нулевой НДС', () => {
    const input = {
      quantity: 1000,
      pricePerUnit: 10.00,
      vatRate: 0,
    };
    const result = calculateDeal(input);
    
    expect(result.vatAmount).toBe(0);
    expect(result.total).toBe(10000.00);
  });
});
```

### 1.3 Валидация

```typescript
describe('DealCalculator - Validation', () => {
  
  it('TC-CALC-013: Отрицательное количество', () => {
    const input = {
      quantity: -100,
      pricePerUnit: 10.00,
    };
    
    const errors = validateDealInput(input);
    expect(errors).toContainEqual({
      field: 'quantity',
      code: 'quantity.negative',
      message: 'Quantity cannot be negative',
    });
  });

  it('TC-CALC-014: Отрицательная цена', () => {
    const input = {
      quantity: 100,
      pricePerUnit: -10.00,
    };
    
    const errors = validateDealInput(input);
    expect(errors).toContainEqual({
      field: 'pricePerUnit',
      code: 'price.negative',
      message: 'Price must be positive',
    });
  });

  it('TC-CALC-015: Некорректный НДС', () => {
    const input = {
      quantity: 100,
      pricePerUnit: 10.00,
      vatRate: 0.25, // Недопустимая ставка
    };
    
    const errors = validateDealInput(input);
    expect(errors).toContainEqual({
      field: 'vatRate',
      code: 'vat.invalid',
      message: 'VAT rate must be 0, 0.10, or 0.18',
    });
  });

  it('TC-CALC-016: Превышение максимальной суммы', () => {
    const input = {
      quantity: 1000000000,
      pricePerUnit: 10000.00,
    };
    
    const errors = validateDealInput(input);
    expect(errors).toContainEqual({
      field: 'total',
      code: 'total.exceeded',
      message: 'Total amount exceeds maximum limit',
    });
  });

  it('TC-CALC-017: Неправильная точность количества', () => {
    const input = {
      quantity: 100.1234, // 4 знака после запятой
      pricePerUnit: 10.00,
      unit: 'pieces', // Для штук только целые
    };
    
    const errors = validateDealInput(input);
    expect(errors).toContainEqual({
      field: 'quantity',
      code: 'quantity.precision',
      message: 'For pieces, quantity must be integer',
    });
  });

  it('TC-CALC-018: Ниже минимальной партии', () => {
    const input = {
      quantity: 50,
      pricePerUnit: 10.00,
      minLotSize: 100,
    };
    
    const errors = validateDealInput(input);
    expect(errors).toContainEqual({
      field: 'quantity',
      code: 'quantity.minLot',
      message: 'Minimum lot size is 100',
    });
  });
});
```

### 1.4 Валютные Операции

```typescript
describe('DealCalculator - Currency Operations', () => {
  
  it('TC-CALC-019: Конвертация USD в EUR', () => {
    const input = {
      quantity: 1000,
      pricePerUnit: 2.50,
      currency: 'USD',
      targetCurrency: 'EUR',
      exchangeRate: 0.85,
    };
    const result = calculateDeal(input);
    
    expect(result.subtotalUSD).toBe(2500.00);
    expect(result.subtotalEUR).toBe(2125.00);
  });

  it('TC-CALC-020: Исторический курс валюты', () => {
    const input = {
      quantity: 1000,
      pricePerUnit: 2.50,
      currency: 'USD',
      dealDate: '2024-01-15',
      useHistoricalRate: true,
    };
    const result = calculateDeal(input);
    
    expect(result.exchangeRateDate).toBe('2024-01-15');
    expect(result.exchangeRate).toBeDefined();
  });

  it('TC-CALC-021: Округление валют', () => {
    const input = {
      quantity: 100,
      pricePerUnit: 10.555,
      currency: 'JPY', // Нет копеек
    };
    const result = calculateDeal(input);
    
    expect(result.subtotal).toBe(1056); // Округление до целых
  });
});
```

---

## 2. Стакан Заявок (Order Book) - Test Cases

### 2.1 Базовая Функциональность

```typescript
describe('OrderBook - Basic Operations', () => {
  
  it('TC-OB-001: Отображение списка заявок', () => {
    const orders = [
      { id: '1', price: 100.50, quantity: 1000, type: 'bid' },
      { id: '2', price: 100.25, quantity: 2000, type: 'bid' },
      { id: '3', price: 100.75, quantity: 1500, type: 'ask' },
    ];
    
    render(<OrderBook orders={orders} />);
    
    expect(screen.getByText('100.50')).toBeInTheDocument();
    expect(screen.getByText('1000')).toBeInTheDocument();
  });

  it('TC-OB-002: Сортировка по цене (bids - убывание)', () => {
    const orders = [
      { id: '1', price: 100.00, quantity: 1000, type: 'bid' },
      { id: '2', price: 100.50, quantity: 2000, type: 'bid' },
      { id: '3', price: 100.25, quantity: 1500, type: 'bid' },
    ];
    
    render(<OrderBook orders={orders} />);
    const prices = screen.getAllByTestId('bid-price').map(el => el.textContent);
    
    expect(prices).toEqual(['100.50', '100.25', '100.00']);
  });

  it('TC-OB-003: Сортировка по цене (asks - возрастание)', () => {
    const orders = [
      { id: '1', price: 100.50, quantity: 1000, type: 'ask' },
      { id: '2', price: 100.00, quantity: 2000, type: 'ask' },
      { id: '3', price: 100.25, quantity: 1500, type: 'ask' },
    ];
    
    render(<OrderBook orders={orders} />);
    const prices = screen.getAllByTestId('ask-price').map(el => el.textContent);
    
    expect(prices).toEqual(['100.00', '100.25', '100.50']);
  });

  it('TC-OB-004: Spread calculation', () => {
    const bids = [{ price: 100.50 }];
    const asks = [{ price: 100.75 }];
    
    render(<OrderBook bids={bids} asks={asks} />);
    
    expect(screen.getByTestId('spread')).toHaveTextContent('0.25');
  });
});
```

### 2.2 WebSocket Обновления

```typescript
describe('OrderBook - WebSocket Updates', () => {
  
  it('TC-OB-005: Добавление новой заявки', () => {
    const { rerender } = render(<OrderBook orders={[]} />);
    
    // Simulate WebSocket update
    const newOrder = { id: '1', price: 100.50, quantity: 1000, type: 'bid' };
    rerender(<OrderBook orders={[newOrder]} />);
    
    expect(screen.getByText('100.50')).toBeInTheDocument();
  });

  it('TC-OB-006: Обновление существующей заявки', () => {
    const initialOrders = [{ id: '1', price: 100.50, quantity: 1000, type: 'bid' }];
    const { rerender } = render(<OrderBook orders={initialOrders} />);
    
    const updatedOrders = [{ id: '1', price: 100.50, quantity: 1500, type: 'bid' }];
    rerender(<OrderBook orders={updatedOrders} />);
    
    expect(screen.getByText('1500')).toBeInTheDocument();
    expect(screen.queryByText('1000')).not.toBeInTheDocument();
  });

  it('TC-OB-007: Удаление заявки', () => {
    const initialOrders = [{ id: '1', price: 100.50, quantity: 1000, type: 'bid' }];
    const { rerender } = render(<OrderBook orders={initialOrders} />);
    
    rerender(<OrderBook orders={[]} />);
    
    expect(screen.queryByText('100.50')).not.toBeInTheDocument();
  });

  it('TC-OB-008: Быстрые обновления (throttling)', async () => {
    const mockThrottle = jest.fn();
    jest.useFakeTimers();
    
    render(<OrderBook onUpdate={mockThrottle} throttleMs={100} />);
    
    // Simulate rapid updates
    for (let i = 0; i < 10; i++) {
      simulateWebSocketUpdate({ price: 100 + i });
    }
    
    jest.advanceTimersByTime(100);
    
    // Should be throttled, not called 10 times
    expect(mockThrottle).toHaveBeenCalledTimes(1);
    
    jest.useRealTimers();
  });
});
```

### 2.3 Фильтрация и Поиск

```typescript
describe('OrderBook - Filtering', () => {
  
  it('TC-OB-009: Фильтр по минимальной цене', () => {
    const orders = [
      { id: '1', price: 100.00, quantity: 1000, type: 'bid' },
      { id: '2', price: 100.50, quantity: 2000, type: 'bid' },
      { id: '3', price: 101.00, quantity: 1500, type: 'bid' },
    ];
    
    render(<OrderBook orders={orders} minPrice={100.50} />);
    
    expect(screen.queryByText('100.00')).not.toBeInTheDocument();
    expect(screen.getByText('100.50')).toBeInTheDocument();
    expect(screen.getByText('101.00')).toBeInTheDocument();
  });

  it('TC-OB-010: Фильтр по максимальной цене', () => {
    const orders = [
      { id: '1', price: 100.00, quantity: 1000, type: 'ask' },
      { id: '2', price: 100.50, quantity: 2000, type: 'ask' },
      { id: '3', price: 101.00, quantity: 1500, type: 'ask' },
    ];
    
    render(<OrderBook orders={orders} maxPrice={100.50} />);
    
    expect(screen.getByText('100.00')).toBeInTheDocument();
    expect(screen.getByText('100.50')).toBeInTheDocument();
    expect(screen.queryByText('101.00')).not.toBeInTheDocument();
  });

  it('TC-OB-011: Фильтр по минимальному объему', () => {
    const orders = [
      { id: '1', price: 100.00, quantity: 500, type: 'bid' },
      { id: '2', price: 100.50, quantity: 2000, type: 'bid' },
      { id: '3', price: 101.00, quantity: 1500, type: 'bid' },
    ];
    
    render(<OrderBook orders={orders} minQuantity={1000} />);
    
    expect(screen.queryByText('500')).not.toBeInTheDocument();
    expect(screen.getByText('2000')).toBeInTheDocument();
    expect(screen.getByText('1500')).toBeInTheDocument();
  });

  it('TC-OB-012: Комбинированные фильтры', () => {
    const orders = [
      { id: '1', price: 100.00, quantity: 500, type: 'bid' },
      { id: '2', price: 100.50, quantity: 2000, type: 'bid' },
      { id: '3', price: 101.00, quantity: 1500, type: 'bid' },
      { id: '4', price: 102.00, quantity: 3000, type: 'bid' },
    ];
    
    render(
      <OrderBook 
        orders={orders} 
        minPrice={100.50} 
        maxPrice={101.50}
        minQuantity={1000}
      />
    );
    
    expect(screen.queryByText('100.00')).not.toBeInTheDocument();
    expect(screen.getByText('100.50')).toBeInTheDocument();
    expect(screen.getByText('101.00')).toBeInTheDocument();
    expect(screen.queryByText('102.00')).not.toBeInTheDocument();
  });
});
```

### 2.4 Пагинация и Виртуализация

```typescript
describe('OrderBook - Pagination & Virtualization', () => {
  
  it('TC-OB-013: Отображение первой страницы', () => {
    const orders = Array.from({ length: 100 }, (_, i) => ({
      id: String(i),
      price: 100 + i * 0.01,
      quantity: 1000,
      type: 'bid',
    }));
    
    render(<OrderBook orders={orders} pageSize={20} />);
    
    expect(screen.getAllByTestId('order-row')).toHaveLength(20);
  });

  it('TC-OB-014: Переход на следующую страницу', () => {
    const orders = Array.from({ length: 100 }, (_, i) => ({
      id: String(i),
      price: 100 + i * 0.01,
      quantity: 1000,
      type: 'bid',
    }));
    
    render(<OrderBook orders={orders} pageSize={20} />);
    
    fireEvent.click(screen.getByText('Next'));
    
    expect(screen.getByText('100.20')).toBeInTheDocument();
    expect(screen.queryByText('100.00')).not.toBeInTheDocument();
  });

  it('TC-OB-015: Virtual scrolling', () => {
    const orders = Array.from({ length: 1000 }, (_, i) => ({
      id: String(i),
      price: 100 + i * 0.01,
      quantity: 1000,
      type: 'bid',
    }));
    
    render(<OrderBook orders={orders} virtualized itemHeight={40} />);
    
    // Only visible items should be rendered
    const visibleItems = screen.getAllByTestId('order-row');
    expect(visibleItems.length).toBeLessThan(100);
    expect(visibleItems.length).toBeGreaterThan(10);
  });
});
```

---

## 3. Формы - Test Cases

### 3.1 React Hook Form + Zod

```typescript
describe('DealForm - Validation & Submission', () => {
  
  it('TC-FORM-001: Успешная отправка формы', async () => {
    const onSubmit = jest.fn();
    render(<DealForm onSubmit={onSubmit} />);
    
    await userEvent.type(screen.getByLabelText('Quantity'), '1000');
    await userEvent.type(screen.getByLabelText('Price'), '2.50');
    await userEvent.selectOptions(screen.getByLabelText('Currency'), 'USD');
    
    await userEvent.click(screen.getByText('Calculate'));
    
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        quantity: 1000,
        price: 2.50,
        currency: 'USD',
      });
    });
  });

  it('TC-FORM-002: Ошибка валидации - пустые поля', async () => {
    render(<DealForm />);
    
    await userEvent.click(screen.getByText('Calculate'));
    
    expect(await screen.findByText('Quantity is required')).toBeInTheDocument();
    expect(await screen.findByText('Price is required')).toBeInTheDocument();
  });

  it('TC-FORM-003: Ошибка валидации - отрицательное значение', async () => {
    render(<DealForm />);
    
    await userEvent.type(screen.getByLabelText('Quantity'), '-100');
    await userEvent.click(screen.getByText('Calculate'));
    
    expect(await screen.findByText('Quantity must be positive')).toBeInTheDocument();
  });

  it('TC-FORM-004: Условная валидация - доставка', async () => {
    render(<DealForm />);
    
    await userEvent.click(screen.getByLabelText('Include delivery'));
    await userEvent.click(screen.getByText('Calculate'));
    
    expect(await screen.findByText('Delivery address is required')).toBeInTheDocument();
  });

  it('TC-FORM-005: Динамические поля - добавление позиции', async () => {
    render(<DealForm />);
    
    await userEvent.click(screen.getByText('Add item'));
    
    expect(screen.getAllByLabelText('Quantity')).toHaveLength(2);
  });

  it('TC-FORM-006: Сброс формы', async () => {
    render(<DealForm />);
    
    await userEvent.type(screen.getByLabelText('Quantity'), '1000');
    await userEvent.click(screen.getByText('Reset'));
    
    expect(screen.getByLabelText('Quantity')).toHaveValue('');
  });
});
```

---

## 4. E2E Тесты (Playwright)

```typescript
// e2e/deal-calculator.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Deal Calculator E2E', () => {
  
  test('E2E-001: Полный цикл расчета сделки', async ({ page }) => {
    await page.goto('/calculator');
    
    // Fill form
    await page.fill('[name="quantity"]', '1000');
    await page.fill('[name="pricePerUnit"]', '2.50');
    await page.selectOption('[name="currency"]', 'USD');
    await page.selectOption('[name="vatRate"]', '0.18');
    
    // Calculate
    await page.click('button:has-text("Calculate")');
    
    // Verify results
    await expect(page.locator('[data-testid="subtotal"]')).toHaveText('$2,500.00');
    await expect(page.locator('[data-testid="vatAmount"]')).toHaveText('$450.00');
    await expect(page.locator('[data-testid="total"]')).toHaveText('$2,950.00');
    
    // Save deal
    await page.click('button:has-text("Save Deal")');
    
    // Verify success
    await expect(page.locator('.toast-success')).toContainText('Deal saved successfully');
  });

  test('E2E-002: Валидация формы', async ({ page }) => {
    await page.goto('/calculator');
    
    // Submit empty form
    await page.click('button:has-text("Calculate")');
    
    // Check error messages
    await expect(page.locator('[data-testid="error-quantity"]')).toBeVisible();
    await expect(page.locator('[data-testid="error-price"]')).toBeVisible();
  });

  test('E2E-003: Работа со стаканом', async ({ page }) => {
    await page.goto('/order-book');
    
    // Wait for data to load
    await page.waitForSelector('[data-testid="order-row"]');
    
    // Apply filter
    await page.fill('[name="minPrice"]', '100');
    await page.click('button:has-text("Apply")');
    
    // Verify filtered results
    const rows = await page.locator('[data-testid="order-row"]').count();
    expect(rows).toBeGreaterThan(0);
    
    // Click on order
    await page.click('[data-testid="order-row"]:first-child');
    
    // Verify navigation to deal page
    await expect(page).toHaveURL(/\/deal\/\d+/);
  });

  test('E2E-004: Offline mode', async ({ page, context }) => {
    await page.goto('/calculator');
    
    // Fill form
    await page.fill('[name="quantity"]', '1000');
    await page.fill('[name="pricePerUnit"]', '2.50');
    
    // Go offline
    await context.setOffline(true);
    
    // Try to submit
    await page.click('button:has-text("Calculate")');
    
    // Verify offline indicator
    await expect(page.locator('[data-testid="offline-banner"]')).toBeVisible();
    
    // Go back online
    await context.setOffline(false);
    
    // Verify sync
    await expect(page.locator('[data-testid="sync-success"]')).toBeVisible();
  });

  test('E2E-005: Keyboard navigation', async ({ page }) => {
    await page.goto('/calculator');
    
    // Tab through form
    await page.keyboard.press('Tab');
    await expect(page.locator('[name="quantity"]')).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(page.locator('[name="pricePerUnit"]')).toBeFocused();
    
    // Submit with Enter
    await page.keyboard.press('Enter');
    
    // Check if submitted or next field focused
    await expect(page.locator('[name="currency"]')).toBeFocused();
  });

  test('E2E-006: Responsive design', async ({ page }) => {
    // Mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/calculator');
    
    // Check if form is accessible
    await expect(page.locator('[name="quantity"]')).toBeVisible();
    
    // Tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    
    // Desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
  });
});
```

---

## 5. Performance Тесты

```typescript
// performance/lighthouse.spec.ts

import { test, expect } from '@playwright/test';
import { playAudit } from 'playwright-lighthouse';

test.describe('Performance Tests', () => {
  
  test('PERF-001: Lighthouse audit - Calculator page', async ({ page }) => {
    await page.goto('/calculator');
    
    await playAudit({
      page,
      thresholds: {
        performance: 90,
        accessibility: 100,
        'best-practices': 90,
        seo: 80,
      },
    });
  });

  test('PERF-002: Web Vitals - FCP, LCP, CLS', async ({ page }) => {
    await page.goto('/order-book');
    
    // Measure FCP
    const fcp = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          resolve(entries[0]?.startTime);
        }).observe({ entryTypes: ['paint'] });
      });
    });
    
    expect(fcp).toBeLessThan(1800); // FCP < 1.8s
  });

  test('PERF-003: Bundle size check', async () => {
    // This would be run in CI with bundle analyzer
    const stats = require('../build/stats.json');
    const totalSize = stats.assets
      .filter(a => a.name.endsWith('.js'))
      .reduce((sum, a) => sum + a.size, 0);
    
    expect(totalSize).toBeLessThan(500 * 1024); // < 500KB
  });

  test('PERF-004: Order book with 1000 items', async ({ page }) => {
    await page.goto('/order-book?mock=1000');
    
    const startTime = Date.now();
    await page.waitForSelector('[data-testid="order-row"]');
    const loadTime = Date.now() - startTime;
    
    expect(loadTime).toBeLessThan(1000); // < 1s to render
    
    // Check frame rate during scroll
    const frameDrops = await page.evaluate(async () => {
      let drops = 0;
      let lastTime = performance.now();
      
      const checkFrame = () => {
        const now = performance.now();
        if (now - lastTime > 20) drops++; // > 20ms = dropped frame
        lastTime = now;
        requestAnimationFrame(checkFrame);
      };
      
      requestAnimationFrame(checkFrame);
      
      // Scroll for 1 second
      await new Promise(resolve => setTimeout(resolve, 1000));
      return drops;
    });
    
    expect(frameDrops).toBeLessThan(10); // < 10 dropped frames
  });
});
```

---

## 6. Security Тесты

```typescript
// security/xss.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Security Tests', () => {
  
  test('SEC-001: XSS prevention in calculator notes', async ({ page }) => {
    await page.goto('/calculator');
    
    // Try to inject script
    await page.fill('[name="notes"]', '<script>alert("xss")</script>');
    await page.fill('[name="quantity"]', '1000');
    await page.fill('[name="pricePerUnit"]', '2.50');
    await page.click('button:has-text("Calculate")');
    
    // Verify script is not executed
    const dialogHandled = await page.evaluate(() => {
      return new Promise((resolve) => {
        window.alert = () => resolve(false);
        setTimeout(() => resolve(true), 100);
      });
    });
    
    expect(dialogHandled).toBe(true); // No alert shown
    
    // Verify script is escaped in output
    const notesOutput = await page.locator('[data-testid="notes-output"]').textContent();
    expect(notesOutput).not.toContain('<script>');
  });

  test('SEC-002: CSRF token validation', async ({ page, context }) => {
    // Intercept request and remove CSRF token
    await page.route('**/api/deals', route => {
      const headers = route.request().headers();
      delete headers['x-csrf-token'];
      route.continue({ headers });
    });
    
    await page.goto('/calculator');
    await page.fill('[name="quantity"]', '1000');
    await page.fill('[name="pricePerUnit"]', '2.50');
    await page.click('button:has-text("Save Deal")');
    
    // Should receive 403
    await expect(page.locator('.error-message')).toContainText('Invalid CSRF token');
  });

  test('SEC-003: Rate limiting', async ({ page }) => {
    await page.goto('/calculator');
    
    // Make many requests quickly
    for (let i = 0; i < 20; i++) {
      await page.click('button:has-text("Calculate")');
    }
    
    // Should be rate limited
    await expect(page.locator('.error-message')).toContainText('Too many requests');
  });

  test('SEC-004: SQL injection prevention', async ({ page }) => {
    await page.goto('/order-book');
    
    // Try SQL injection in search
    await page.fill('[name="search"]', "'; DROP TABLE orders; --");
    await page.click('button:has-text("Search")');
    
    // Should not crash or expose data
    await expect(page.locator('[data-testid="order-row"]').first()).toBeVisible();
  });
});
```

---

## 7. Accessibility Тесты

```typescript
// a11y/axe.spec.ts

import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Accessibility Tests', () => {
  
  test('A11Y-001: Calculator page - no violations', async ({ page }) => {
    await page.goto('/calculator');
    await injectAxe(page);
    
    await checkA11y(page, null, {
      axeOptions: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa'],
        },
      },
    });
  });

  test('A11Y-002: Order book - keyboard navigation', async ({ page }) => {
    await page.goto('/order-book');
    
    // Tab to first order
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    const focusedElement = await page.evaluate(() => {
      return document.activeElement?.getAttribute('data-testid');
    });
    
    expect(focusedElement).toBe('order-row');
    
    // Enter to select
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/deal/);
  });

  test('A11Y-003: Form labels and ARIA', async ({ page }) => {
    await page.goto('/calculator');
    
    // Check all inputs have labels
    const inputs = await page.locator('input, select, textarea').all();
    
    for (const input of inputs) {
      const hasLabel = await input.evaluate(el => {
        const id = el.id;
        const ariaLabel = el.getAttribute('aria-label');
        const ariaLabelledBy = el.getAttribute('aria-labelledby');
        const hasLabelElement = id && document.querySelector(`label[for="${id}"]`);
        return hasLabelElement || ariaLabel || ariaLabelledBy;
      });
      
      expect(hasLabel).toBeTruthy();
    }
  });

  test('A11Y-004: Color contrast', async ({ page }) => {
    await page.goto('/calculator');
    await injectAxe(page);
    
    await checkA11y(page, null, {
      axeOptions: {
        runOnly: ['color-contrast'],
      },
    });
  });

  test('A11Y-005: Screen reader announcements', async ({ page }) => {
    await page.goto('/calculator');
    
    // Fill and submit form
    await page.fill('[name="quantity"]', '1000');
    await page.fill('[name="pricePerUnit"]', '2.50');
    await page.click('button:has-text("Calculate")');
    
    // Check for live region
    const liveRegion = await page.locator('[aria-live="polite"]').textContent();
    expect(liveRegion).toContain('Calculation complete');
  });
});
```

---

## 8. Test Data

### 8.1 Mock Orders

```typescript
// test-data/orders.ts

export const mockOrders = {
  bids: [
    { id: 'b1', price: 100.50, quantity: 1000, type: 'bid', trader: 'Trader A' },
    { id: 'b2', price: 100.25, quantity: 2000, type: 'bid', trader: 'Trader B' },
    { id: 'b3', price: 100.00, quantity: 1500, type: 'bid', trader: 'Trader C' },
    { id: 'b4', price: 99.75, quantity: 3000, type: 'bid', trader: 'Trader D' },
    { id: 'b5', price: 99.50, quantity: 2500, type: 'bid', trader: 'Trader E' },
  ],
  asks: [
    { id: 'a1', price: 100.75, quantity: 1200, type: 'ask', trader: 'Trader F' },
    { id: 'a2', price: 101.00, quantity: 1800, type: 'ask', trader: 'Trader G' },
    { id: 'a3', price: 101.25, quantity: 2200, type: 'ask', trader: 'Trader H' },
    { id: 'a4', price: 101.50, quantity: 1500, type: 'ask', trader: 'Trader I' },
    { id: 'a5', price: 101.75, quantity: 2000, type: 'ask', trader: 'Trader J' },
  ],
};

export const generateLargeOrderSet = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `order-${i}`,
    price: 100 + (i % 100) * 0.01,
    quantity: 1000 + (i % 10) * 100,
    type: i % 2 === 0 ? 'bid' : 'ask',
    trader: `Trader ${String.fromCharCode(65 + (i % 26))}`,
    timestamp: new Date(Date.now() - i * 1000).toISOString(),
  }));
};

export const edgeCaseOrders = {
  zeroQuantity: { id: 'e1', price: 100, quantity: 0, type: 'bid' },
  veryLargeQuantity: { id: 'e2', price: 100, quantity: 999999999, type: 'bid' },
  verySmallPrice: { id: 'e3', price: 0.0001, quantity: 1000, type: 'bid' },
  veryLargePrice: { id: 'e4', price: 999999, quantity: 1, type: 'ask' },
  negativePrice: { id: 'e5', price: -100, quantity: 1000, type: 'bid' },
};
```

### 8.2 Mock API Responses

```typescript
// test-data/api-responses.ts

export const mockCalculateResponse = {
  success: true,
  data: {
    subtotal: 2500.00,
    vatAmount: 450.00,
    platformFee: 50.00,
    deliveryCost: 0,
    insurance: 12.50,
    total: 3012.50,
    currency: 'USD',
    breakdown: [
      { label: 'Subtotal', amount: 2500.00 },
      { label: 'VAT (18%)', amount: 450.00 },
      { label: 'Platform Fee', amount: 50.00 },
      { label: 'Insurance', amount: 12.50 },
    ],
  },
};

export const mockErrorResponse = {
  success: false,
  error: {
    code: 'VALIDATION_ERROR',
    message: 'Invalid input parameters',
    details: [
      { field: 'quantity', message: 'Must be greater than 0' },
      { field: 'price', message: 'Must be positive' },
    ],
  },
};

export const mockWebSocketMessages = {
  newOrder: {
    type: 'ORDER_ADDED',
    data: { id: 'new1', price: 100.60, quantity: 500, type: 'bid' },
  },
  updateOrder: {
    type: 'ORDER_UPDATED',
    data: { id: 'b1', price: 100.50, quantity: 800 },
  },
  deleteOrder: {
    type: 'ORDER_DELETED',
    data: { id: 'b2' },
  },
  priceAlert: {
    type: 'PRICE_ALERT',
    data: { symbol: 'WHEAT', price: 101.00, threshold: 100.00 },
  },
};
```

---

## 9. Test Coverage Goals

| Компонент | Unit | Integration | E2E | Целевое покрытие |
|-----------|------|-------------|-----|------------------|
| Calculator | ✅ | ✅ | ✅ | >90% |
| OrderBook | ✅ | ✅ | ✅ | >80% |
| Forms | ✅ | ✅ | ✅ | >85% |
| Validation | ✅ | ✅ | - | >95% |
| Formatters | ✅ | - | - | >95% |
| Hooks | ✅ | ✅ | - | >80% |
| Utils | ✅ | - | - | >90% |
| API Client | ✅ | ✅ | - | >80% |
| WebSocket | - | ✅ | ✅ | >70% |

---

*Document Version: 1.0*  
*Update with new test cases as features are added*
