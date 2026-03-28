# AGRO VELES — Calculator Business Logic
## Спецификация бизнес-логики калькулятора сделок

---

## 1. КОНСТАНТЫ И ПАРАМЕТРЫ

### 1.1 Фиксированные ставки

```javascript
const BUSINESS_CONSTANTS = {
  // НДС на товар (сельхозпродукция)
  GOODS_VAT_RATE: 0.10,        // 10%
  
  // НДС на логистику (транспортные услуги)
  LOGISTICS_VAT_RATE: 0.22,    // 22% (бывший 20% + 2%)
  
  // Ставка финансирования по умолчанию
  FINANCE_ANNUAL_RATE: 0.18,   // 18% годовых
  
  // Тариф логистики за км
  LOGISTICS_RATE_PER_KM: 3.5,  // ₽/км/т
  
  // Дней в году для расчёта
  DAYS_IN_YEAR: 365,
};
```

### 1.2 Режимы работы

```javascript
const DEAL_MODES = {
  TRADER: 'trader',    // Трейдер (полный расчёт)
  AGENT: 'agent',      // Агент (только комиссия)
};

const TAX_MODES = {
  OSNO: 'osno',        // Общая система налогообложения
  USN: 'usn',          // Упрощённая система (НДС не к вычету)
};

const VAT_MODES = {
  WITH_VAT: 'with_vat',    // С НДС
  WITHOUT_VAT: 'without_vat', // Без НДС
};
```

---

## 2. СТРУКТУРА ДАННЫХ КАЛЬКУЛЯТОРА

### 2.1 Входные параметры (Input)

```typescript
interface CalculatorInput {
  // Режим сделки
  dealMode: 'trader' | 'agent';
  
  // Цены
  sellerPrice: number;           // Цена продавца, ₽/т
  sellerVatMode: 'with_vat' | 'without_vat';
  sellerTaxMode: 'osno' | 'usn';
  
  buyerPrice: number;            // Цена покупателя, ₽/т (только для trader)
  buyerVatMode: 'with_vat' | 'without_vat';
  
  otherExpenses: number;         // Прочие расходы, ₽/т
  otherExpensesVatMode: 'with_vat' | 'without_vat';
  
  // Объём
  volume: number;                // Объём, тонн
  
  // Логистика
  loadingPoint: string;          // Точка погрузки
  unloadingPoint: string;        // Точка выгрузки
  distance: number;              // Расстояние, км
  logisticsRate: number;         // Тариф перевозки, ₽/км/т
  logisticsVatMode: 'with_vat' | 'without_vat';
  
  // Финансирование
  postpaymentDays: number;       // Постоплата, дней (0 = предоплата)
  financeRate: number;           // Ставка финансирования, % годовых
  
  // Партнёрство
  partnerOffer: boolean;         // Предложить реализацию AGROVELES
}
```

### 2.2 Выходные параметры (Output)

```typescript
interface CalculatorOutput {
  // Основные показатели
  marginPerTon: number;          // Маржа на тонну (до налога на прибыль, без НДС)
  totalMargin: number;           // Общая маржа (чистая)
  marginPercent: number;         // Маржа % (чистая)
  
  // Детализация
  grossMargin: number;           // Валовая маржа
  financeCost: number;           // Стоимость денег
  vatToPay: number;              // НДС к уплате
  
  // Себестоимость и реализация
  costPriceWithVat: number;      // Себестоимость с НДС
  sellingPriceWithVat: number;   // Цена реализации с НДС
  
  // Логистика
  logisticsCostPerTon: number;   // Стоимость логистики, ₽/т
  totalLogisticsCost: number;    // Общая стоимость логистики
  
  // Финансирование
  totalFinanceCost: number;      // Общая стоимость денег
}
```

---

## 3. ФОРМУЛЫ РАСЧЁТА

### 3.1 Расчёт цен без НДС

```javascript
/**
 * Перевод цены "с НДС" в цену "без НДС"
 * @param {number} priceWithVat - Цена с НДС
 * @param {number} vatRate - Ставка НДС (0.10 для товара, 0.22 для логистики)
 * @returns {number} Цена без НДС
 */
function extractVat(priceWithVat, vatRate) {
  return priceWithVat / (1 + vatRate);
}

/**
 * Расчёт НДС из цены "с НДС"
 * @param {number} priceWithVat - Цена с НДС
 * @param {number} vatRate - Ставка НДС
 * @returns {number} Сумма НДС
 */
function calculateVatAmount(priceWithVat, vatRate) {
  return priceWithVat - extractVat(priceWithVat, vatRate);
}
```

### 3.2 Расчёт логистики

```javascript
/**
 * Расчёт стоимости логистики
 * @param {number} distance - Расстояние, км
 * @param {number} rate - Тариф, ₽/км/т
 * @returns {number} Стоимость логистики, ₽/т
 */
function calculateLogisticsCost(distance, rate) {
  return distance * rate;
}

/**
 * Расчёт логистики с НДС
 * @param {number} logisticsCostWithoutVat - Стоимость без НДС
 * @param {boolean} withVat - С НДС или без
 * @returns {Object} { withVat, withoutVat, vatAmount }
 */
function calculateLogisticsWithVat(logisticsCostWithoutVat, withVat) {
  if (withVat) {
    const withVatAmount = logisticsCostWithoutVat * (1 + LOGISTICS_VAT_RATE);
    return {
      withVat: withVatAmount,
      withoutVat: logisticsCostWithoutVat,
      vatAmount: withVatAmount - logisticsCostWithoutVat
    };
  }
  return {
    withVat: logisticsCostWithoutVat,
    withoutVat: logisticsCostWithoutVat,
    vatAmount: 0
  };
}
```

### 3.3 Расчёт финансирования (стоимости денег)

```javascript
/**
 * Расчёт стоимости денег на период постоплаты
 * @param {number} amount - Сумма финансирования
 * @param {number} days - Количество дней постоплаты
 * @param {number} annualRate - Годовая ставка (0.18 = 18%)
 * @returns {number} Стоимость денег
 */
function calculateFinanceCost(amount, days, annualRate) {
  if (days <= 0) return 0;
  return amount * annualRate * (days / DAYS_IN_YEAR);
}

/**
 * Расчёт для сделки
 * @param {number} dealAmount - Сумма сделки (себестоимость)
 * @param {number} postpaymentDays - Дни постоплаты
 * @param {number} rate - Ставка % годовых
 * @param {number} volume - Объём, тонн
 * @returns {Object} { perTon, total }
 */
function calculateDealFinanceCost(dealAmount, postpaymentDays, rate, volume) {
  const total = calculateFinanceCost(dealAmount, postpaymentDays, rate);
  return {
    perTon: total / volume,
    total: total
  };
}
```

### 3.4 Основной расчёт сделки (Режим ТРЕЙДЕР)

```javascript
/**
 * Полный расчёт сделки в режиме ТРЕЙДЕР
 * @param {CalculatorInput} input - Входные данные
 * @returns {CalculatorOutput} Результаты расчёта
 */
function calculateTraderDeal(input) {
  const { 
    sellerPrice, sellerVatMode, sellerTaxMode,
    buyerPrice, buyerVatMode,
    otherExpenses, otherExpensesVatMode,
    volume, distance, logisticsRate, logisticsVatMode,
    postpaymentDays, financeRate 
  } = input;
  
  // === 1. РАСЧЁТ ЦЕН БЕЗ НДС ===
  
  // Цена продавца без НДС
  const sellerPriceWithoutVat = sellerVatMode === 'with_vat' 
    ? extractVat(sellerPrice, GOODS_VAT_RATE)
    : sellerPrice;
  
  // Цена покупателя без НДС
  const buyerPriceWithoutVat = buyerVatMode === 'with_vat'
    ? extractVat(buyerPrice, GOODS_VAT_RATE)
    : buyerPrice;
  
  // Прочие расходы без НДС
  const otherExpensesWithoutVat = otherExpensesVatMode === 'with_vat'
    ? extractVat(otherExpenses, GOODS_VAT_RATE)
    : otherExpenses;
  
  // === 2. РАСЧЁТ ЛОГИСТИКИ ===
  
  const logisticsCostPerTonRaw = calculateLogisticsCost(distance, logisticsRate);
  const logisticsData = calculateLogisticsWithVat(
    logisticsCostPerTonRaw, 
    logisticsVatMode === 'with_vat'
  );
  const logisticsCostPerTon = logisticsData.withoutVat;
  
  // === 3. СЕБЕСТОИМОСТЬ ===
  
  // Себестоимость без НДС (на тонну)
  const costPriceWithoutVat = sellerPriceWithoutVat + 
    otherExpensesWithoutVat + 
    logisticsCostPerTon;
  
  // Себестоимость с НДС (на тонну)
  const costPriceWithVat = sellerPrice + 
    (otherExpensesVatMode === 'with_vat' ? otherExpenses : otherExpenses * (1 + GOODS_VAT_RATE)) +
    logisticsData.withVat;
  
  // === 4. ВЫРУЧКА ===
  
  // Цена реализации без НДС
  const sellingPriceWithoutVat = buyerPriceWithoutVat;
  
  // Цена реализации с НДС
  const sellingPriceWithVat = buyerPrice;
  
  // === 5. ВАЛОВАЯ МАРЖА ===
  
  const grossMarginPerTon = sellingPriceWithoutVat - costPriceWithoutVat;
  const totalGrossMargin = grossMarginPerTon * volume;
  
  // === 6. ФИНАНСИРОВАНИЕ ===
  
  const financeData = calculateDealFinanceCost(
    costPriceWithVat * volume,
    postpaymentDays,
    financeRate,
    volume
  );
  
  // === 7. МАРЖА ДО НАЛОГА НА ПРИБЫЛЬ ===
  
  const marginPerTonBeforeTax = grossMarginPerTon - financeData.perTon;
  const totalMarginBeforeTax = marginPerTonBeforeTax * volume;
  
  // === 8. НДС К УПЛАТЕ ===
  
  // НДС с продаж
  const vatFromSales = buyerVatMode === 'with_vat'
    ? calculateVatAmount(buyerPrice, GOODS_VAT_RATE) * volume
    : 0;
  
  // НДС к вычету (зависит от режима продавца)
  let vatDeduction = 0;
  
  if (sellerVatMode === 'with_vat' && sellerTaxMode === 'osno') {
    // НДС с закупки товара
    vatDeduction += calculateVatAmount(sellerPrice, GOODS_VAT_RATE) * volume;
  }
  
  if (otherExpensesVatMode === 'with_vat') {
    vatDeduction += calculateVatAmount(otherExpenses, GOODS_VAT_RATE) * volume;
  }
  
  if (logisticsVatMode === 'with_vat') {
    vatDeduction += logisticsData.vatAmount * volume;
  }
  
  // НДС к уплате
  const vatToPay = vatFromSales - vatDeduction;
  
  // === 9. ЧИСТАЯ МАРЖА ===
  
  // Для УСН: НДС не к вычету, значит это расход
  const vatExpense = sellerTaxMode === 'usn' && sellerVatMode === 'with_vat'
    ? calculateVatAmount(sellerPrice, GOODS_VAT_RATE) * volume
    : 0;
  
  const totalMargin = totalMarginBeforeTax - vatExpense;
  const marginPerTon = totalMargin / volume;
  
  // === 10. МАРЖА В ПРОЦЕНТАХ ===
  
  const marginPercent = (marginPerTon / costPriceWithoutVat) * 100;
  
  // === РЕЗУЛЬТАТ ===
  
  return {
    marginPerTon: round(marginPerTon, 2),
    totalMargin: round(totalMargin, 2),
    marginPercent: round(marginPercent, 2),
    grossMargin: round(totalGrossMargin, 2),
    financeCost: round(financeData.perTon, 2),
    vatToPay: round(vatToPay, 2),
    costPriceWithVat: round(costPriceWithVat, 2),
    sellingPriceWithVat: round(sellingPriceWithVat, 2),
    logisticsCostPerTon: round(logisticsCostPerTon, 2),
    totalLogisticsCost: round(logisticsData.withoutVat * volume, 2),
    totalFinanceCost: round(financeData.total, 2),
  };
}
```

### 3.5 Расчёт в режиме АГЕНТ

```javascript
/**
 * Расчёт сделки в режиме АГЕНТ (комиссионное вознаграждение)
 * @param {CalculatorInput} input - Входные данные
 * @param {number} commissionPercent - Процент комиссии
 * @returns {CalculatorOutput} Результаты расчёта
 */
function calculateAgentDeal(input, commissionPercent = 2) {
  const { 
    sellerPrice, sellerVatMode, sellerTaxMode,
    volume, distance, logisticsRate, logisticsVatMode,
    postpaymentDays, financeRate 
  } = input;
  
  // Цена продавца без НДС
  const sellerPriceWithoutVat = sellerVatMode === 'with_vat' 
    ? extractVat(sellerPrice, GOODS_VAT_RATE)
    : sellerPrice;
  
  // Комиссия агента
  const commissionPerTon = sellerPriceWithoutVat * (commissionPercent / 100);
  const totalCommission = commissionPerTon * volume;
  
  // Логистика
  const logisticsCostPerTonRaw = calculateLogisticsCost(distance, logisticsRate);
  const logisticsData = calculateLogisticsWithVat(
    logisticsCostPerTonRaw, 
    logisticsVatMode === 'with_vat'
  );
  
  // Финансирование (если агент финансирует)
  const financeData = calculateDealFinanceCost(
    sellerPrice * volume,
    postpaymentDays,
    financeRate,
    volume
  );
  
  // Чистая комиссия
  const marginPerTon = commissionPerTon - logisticsData.withoutVat - financeData.perTon;
  const totalMargin = marginPerTon * volume;
  
  // НДС с комиссии
  const vatOnCommission = commissionPerTon * GOODS_VAT_RATE * volume;
  
  // НДС к уплате (если агент на ОСНО)
  const vatToPay = sellerTaxMode === 'osno' ? vatOnCommission : 0;
  
  return {
    marginPerTon: round(marginPerTon, 2),
    totalMargin: round(totalMargin, 2),
    marginPercent: round((marginPerTon / sellerPriceWithoutVat) * 100, 2),
    grossMargin: round(totalCommission, 2),
    financeCost: round(financeData.perTon, 2),
    vatToPay: round(vatToPay, 2),
    costPriceWithVat: round(sellerPrice + logisticsData.withVat, 2),
    sellingPriceWithVat: round(sellerPrice, 2),
    logisticsCostPerTon: round(logisticsData.withoutVat, 2),
    totalLogisticsCost: round(logisticsData.withoutVat * volume, 2),
    totalFinanceCost: round(financeData.total, 2),
  };
}
```

---

## 4. ВАЛИДАЦИЯ ПОЛЕЙ

### 4.1 Правила валидации

```javascript
const VALIDATION_RULES = {
  sellerPrice: {
    required: true,
    type: 'number',
    min: 0,
    max: 1000000,
    message: 'Цена продавца должна быть от 0 до 1,000,000 ₽/т'
  },
  buyerPrice: {
    required: (input) => input.dealMode === 'trader',
    type: 'number',
    min: 0,
    max: 1000000,
    message: 'Цена покупателя должна быть от 0 до 1,000,000 ₽/т'
  },
  volume: {
    required: true,
    type: 'integer',
    min: 1,
    max: 100000,
    message: 'Объём должен быть от 1 до 100,000 тонн'
  },
  distance: {
    required: false,
    type: 'number',
    min: 0,
    max: 10000,
    message: 'Расстояние должно быть от 0 до 10,000 км'
  },
  logisticsRate: {
    required: false,
    type: 'number',
    min: 0,
    max: 50,
    message: 'Тариф должен быть от 0 до 50 ₽/км/т'
  },
  postpaymentDays: {
    required: false,
    type: 'integer',
    min: 0,
    max: 365,
    message: 'Постоплата должна быть от 0 до 365 дней'
  },
  financeRate: {
    required: false,
    type: 'number',
    min: 0,
    max: 1,
    message: 'Ставка должна быть от 0% до 100%'
  }
};
```

### 4.2 Функция валидации

```javascript
/**
 * Валидация входных данных
 * @param {CalculatorInput} input - Входные данные
 * @returns {Object} { isValid: boolean, errors: string[] }
 */
function validateInput(input) {
  const errors = [];
  
  for (const [field, rules] of Object.entries(VALIDATION_RULES)) {
    const value = input[field];
    
    // Проверка required
    const isRequired = typeof rules.required === 'function' 
      ? rules.required(input) 
      : rules.required;
    
    if (isRequired && (value === undefined || value === null || value === '')) {
      errors.push(`${field}: Обязательное поле`);
      continue;
    }
    
    if (!isRequired && !value) continue;
    
    // Проверка типа
    if (rules.type === 'number' && typeof value !== 'number') {
      errors.push(`${field}: Должно быть числом`);
      continue;
    }
    
    if (rules.type === 'integer' && (!Number.isInteger(value))) {
      errors.push(`${field}: Должно быть целым числом`);
      continue;
    }
    
    // Проверка диапазона
    if (rules.min !== undefined && value < rules.min) {
      errors.push(`${field}: ${rules.message}`);
    }
    
    if (rules.max !== undefined && value > rules.max) {
      errors.push(`${field}: ${rules.message}`);
    }
  }
  
  // Дополнительные бизнес-правила
  if (input.dealMode === 'trader' && input.buyerPrice <= input.sellerPrice) {
    errors.push('buyerPrice: Цена покупателя должна быть выше цены продавца');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}
```

---

## 5. ФОРМАТИРОВАНИЕ ЧИСЕЛ

### 5.1 Правила форматирования

```javascript
/**
 * Форматирование денежных значений
 * @param {number} value - Значение
 * @param {string} currency - Валюта (default: '₽')
 * @returns {string} Отформатированное значение
 */
function formatCurrency(value, currency = '₽') {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value) + ' ' + currency;
}

/**
 * Форматирование процентов
 * @param {number} value - Значение (0.0852 = 8.52%)
 * @returns {string} Отформатированное значение
 */
function formatPercent(value) {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value) + '%';
}

/**
 * Форматирование объёма
 * @param {number} value - Значение в тоннах
 * @returns {string} Отформатированное значение
 */
function formatVolume(value) {
  return new Intl.NumberFormat('ru-RU').format(value) + ' т';
}

/**
 * Округление
 * @param {number} value - Значение
 * @param {number} decimals - Количество знаков после запятой
 * @returns {number} Округлённое значение
 */
function round(value, decimals = 2) {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}
```

---

## 6. ПРИМЕРЫ РАСЧЁТОВ

### 6.1 Пример 1: Базовая сделка трейдера

```javascript
const input = {
  dealMode: 'trader',
  sellerPrice: 15000,           // 15,000 ₽/т с НДС
  sellerVatMode: 'with_vat',
  sellerTaxMode: 'osno',
  buyerPrice: 17000,            // 17,000 ₽/т с НДС
  buyerVatMode: 'with_vat',
  otherExpenses: 500,           // 500 ₽/т с НДС
  otherExpensesVatMode: 'with_vat',
  volume: 500,                  // 500 тонн
  distance: 300,                // 300 км
  logisticsRate: 3.5,           // 3.5 ₽/км/т
  logisticsVatMode: 'with_vat',
  postpaymentDays: 14,          // 14 дней
  financeRate: 0.18             // 18% годовых
};

// Расчёт:
// 1. Цена продавца без НДС: 15000 / 1.10 = 13,636.36 ₽/т
// 2. Цена покупателя без НДС: 17000 / 1.10 = 15,454.55 ₽/т
// 3. Прочие расходы без НДС: 500 / 1.10 = 454.55 ₽/т
// 4. Логистика: 300 × 3.5 = 1,050 ₽/т (без НДС)
// 5. Себестоимость без НДС: 13,636.36 + 454.55 + 1,050 = 15,140.91 ₽/т
// 6. Валовая маржа/т: 15,454.55 - 15,140.91 = 313.64 ₽/т
// 7. Стоимость денег: (15,000 + 500 + 1,155) × 0.18 × (14/365) / 500 = 0.23 ₽/т
// 8. Маржа/т: 313.64 - 0.23 = 313.41 ₽/т
// 9. Общая маржа: 313.41 × 500 = 156,705 ₽
// 10. Маржа %: (313.41 / 15,140.91) × 100 = 2.07%
```

### 6.2 Пример 2: Сделка без НДС

```javascript
const input = {
  dealMode: 'trader',
  sellerPrice: 14000,           // 14,000 ₽/т без НДС
  sellerVatMode: 'without_vat',
  sellerTaxMode: 'usn',
  buyerPrice: 16000,            // 16,000 ₽/т без НДС
  buyerVatMode: 'without_vat',
  otherExpenses: 0,
  otherExpensesVatMode: 'without_vat',
  volume: 1000,
  distance: 0,                  // Без логистики
  logisticsRate: 0,
  logisticsVatMode: 'without_vat',
  postpaymentDays: 0,           // Предоплата
  financeRate: 0.18
};

// Расчёт:
// 1. Маржа/т: 16,000 - 14,000 = 2,000 ₽/т
// 2. Общая маржа: 2,000 × 1,000 = 2,000,000 ₽
// 3. Маржа %: (2,000 / 14,000) × 100 = 14.29%
// 4. НДС к уплате: 0 (все без НДС)
```

---

## 7. ИНТЕГРАЦИЯ С UI

### 7.1 Реактивный расчёт

```javascript
// Псевдокод для реактивного обновления
class Calculator {
  constructor() {
    this.input = this.getDefaultInput();
    this.output = null;
    this.debounceTimer = null;
  }
  
  // Обновление поля с дебаунсом
  updateField(field, value) {
    this.input[field] = value;
    
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.calculate();
    }, 300); // 300ms debounce
  }
  
  // Основной расчёт
  calculate() {
    const validation = validateInput(this.input);
    
    if (!validation.isValid) {
      this.showErrors(validation.errors);
      return;
    }
    
    if (this.input.dealMode === 'trader') {
      this.output = calculateTraderDeal(this.input);
    } else {
      this.output = calculateAgentDeal(this.input);
    }
    
    this.updateUI();
  }
  
  // Обновление интерфейса
  updateUI() {
    // Обновление Results Bar
    document.getElementById('margin-per-ton').textContent = 
      formatCurrency(this.output.marginPerTon);
    document.getElementById('total-margin').textContent = 
      formatCurrency(this.output.totalMargin);
    document.getElementById('margin-percent').textContent = 
      formatPercent(this.output.marginPercent);
    document.getElementById('finance-cost').textContent = 
      formatCurrency(this.output.financeCost);
    document.getElementById('vat-to-pay').textContent = 
      formatCurrency(this.output.vatToPay);
    
    // Цветовая индикация
    this.updateColors();
  }
  
  updateColors() {
    // Положительная маржа — зелёный
    // Отрицательная маржа — красный
    const marginElements = document.querySelectorAll('.margin-value');
    marginElements.forEach(el => {
      el.classList.toggle('positive', this.output.marginPerTon > 0);
      el.classList.toggle('negative', this.output.marginPerTon < 0);
    });
  }
}
```

### 7.2 Автозаполнение из карточки

```javascript
/**
 * Заполнение калькулятора из карточки предложения
 * @param {OfferCard} offer - Данные карточки
 */
function fillFromOffer(offer) {
  const calculator = new Calculator();
  
  calculator.input = {
    ...calculator.getDefaultInput(),
    sellerPrice: offer.price,
    sellerVatMode: offer.vatMode,
    volume: offer.volume,
    loadingPoint: offer.location,
    // Остальные поля по умолчанию
  };
  
  calculator.calculate();
  
  // Анимация подсветки заполненных полей
  highlightFilledFields(['sellerPrice', 'volume', 'loadingPoint']);
}
```

---

## 8. ЭКСПОРТ ДАННЫХ

### 8.1 Формат email-отправки

```
Тема: Расчёт сделки AGRO VELES — [Дата]

═══════════════════════════════════════════════════════════════
РАСЧЁТ СДЕЛКИ
Дата: 15.01.2025 14:30
═══════════════════════════════════════════════════════════════

ИСХОДНЫЕ ДАННЫЕ:
─────────────────────────────────────────────────────────────
Режим: Трейдер
Цена продавца: 15,000.00 ₽/т (с НДС, ОСНО)
Цена покупателя: 17,000.00 ₽/т (с НДС)
Прочие расходы: 500.00 ₽/т (с НДС)
Объём: 500 т

Логистика:
  Расстояние: 300 км
  Тариф: 3.50 ₽/км/т
  Стоимость: 1,050.00 ₽/т (с НДС)

Финансирование:
  Постоплата: 14 дней
  Ставка: 18% годовых

═══════════════════════════════════════════════════════════════
РЕЗУЛЬТАТЫ РАСЧЁТА:
═══════════════════════════════════════════════════════════════

Маржа на тонну:           +313.41 ₽/т
Общая маржа:              +156,705.00 ₽
Маржа %:                  2.07%

Валовая маржа:            +156,820.00 ₽
Стоимость денег:          0.23 ₽/т
НДС к уплате:             -115.00 ₽

Себестоимость с НДС:      16,655.00 ₽/т
Цена реализации с НДС:    17,000.00 ₽/т

═══════════════════════════════════════════════════════════════
С уважением,
AGRO VELES Management
https://agrovelesmanagement.ru
═══════════════════════════════════════════════════════════════
```

---

**Document Version:** 1.0  
**Last Updated:** 2025  
**Author:** Business Logic Team
