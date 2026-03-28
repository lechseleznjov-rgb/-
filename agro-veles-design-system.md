# AGRO VELES Design System
## Premium Agro Trading Platform

---

## 1. ЦВЕТОВАЯ СИСТЕМА (Color Tokens)

### 1.1 Фоновые цвета (Background Colors)

| Токен | Значение | Использование |
|-------|----------|---------------|
| `--bg-primary` | `#0D1117` | Основной фон приложения |
| `--bg-secondary` | `#161B22` | Вторичный фон, сайдбары |
| `--bg-tertiary` | `#1C2128` | Третичный фон, вложенные секции |
| `--bg-elevated` | `#21262D` | Поднятые элементы, карточки |
| `--bg-elevated-hover` | `#2D333B` | Hover для поднятых элементов |
| `--bg-overlay` | `rgba(0, 0, 0, 0.7)` | Модальные оверлеи |
| `--bg-light-zone` | `#F6F8FA` | Светлые зоны (опционально) |

### 1.2 Текстовые цвета (Text Colors)

| Токен | Значение | Использование |
|-------|----------|---------------|
| `--text-primary` | `#F0F6FC` | Основной текст, заголовки |
| `--text-secondary` | `#8B949E` | Вторичный текст, описания |
| `--text-muted` | `#6E7681` | Приглушённый текст, плейсхолдеры |
| `--text-disabled` | `#484F58` | Неактивный текст |
| `--text-inverse` | `#0D1117` | Текст на светлом фоне |
| `--text-brand` | `#3FB950` | Брендовый текст |

### 1.3 Акцентные цвета (Accent Colors)

#### Brand Primary
| Токен | Значение | Использование |
|-------|----------|---------------|
| `--brand-50` | `#DAFBE1` | Светлый фон бренда |
| `--brand-100` | `#ACEEBB` | Фон hover |
| `--brand-200` | `#7FD899` | - |
| `--brand-300` | `#56D364` | - |
| `--brand-400` | `#3FB950` | Основной брендовый |
| `--brand-500` | `#2EA043` | Бренд primary |
| `--brand-600` | `#238636` | Бренд hover |
| `--brand-700` | `#1F6F3B` | Бренд active |
| `--brand-800` | `#1A5F34` | - |
| `--brand-900` | `#144D2B` | Тёмный бренд |

#### Success (Green)
| Токен | Значение | Использование |
|-------|----------|---------------|
| `--success-50` | `#DAFBE1` | Фон success |
| `--success-400` | `#3FB950` | Success icon |
| `--success-500` | `#2EA043` | Success primary |
| `--success-600` | `#238636` | Success hover |

#### Warning (Yellow/Amber)
| Токен | Значение | Использование |
|-------|----------|---------------|
| `--warning-50` | `#FFF8C5` | Фон warning |
| `--warning-400` | `#D29922` | Warning icon |
| `--warning-500` | `#BB8009` | Warning primary |
| `--warning-600` | `#9E6A03` | Warning hover |

#### Danger (Red)
| Токен | Значение | Использование |
|-------|----------|---------------|
| `--danger-50` | `#FFEBE9` | Фон danger |
| `--danger-400` | `#F85149` | Danger icon |
| `--danger-500` | `#DA3633` | Danger primary |
| `--danger-600` | `#B62318` | Danger hover |

#### Info (Blue)
| Токен | Значение | Использование |
|-------|----------|---------------|
| `--info-50` | `#DDF4FF` | Фон info |
| `--info-400` | `#58A6FF` | Info icon |
| `--info-500` | `#388BFD` | Info primary |
| `--info-600` | `#1F6FEB` | Info hover |

### 1.4 Границы и разделители (Borders & Dividers)

| Токен | Значение | Использование |
|-------|----------|---------------|
| `--border-default` | `#30363D` | Стандартная граница |
| `--border-subtle` | `#21262D` | Тонкая граница |
| `--border-strong` | `#8B949E` | Акцентная граница |
| `--border-brand` | `#3FB950` | Брендовая граница |
| `--divider` | `#21262D` | Разделители |

### 1.5 Цвета статусов (Status Colors)

| Статус | Фон | Текст | Бордер | Иконка |
|--------|-----|-------|--------|--------|
| **Active** | `rgba(46, 160, 67, 0.15)` | `#3FB950` | `rgba(46, 160, 67, 0.4)` | 🟢 |
| **Paused** | `rgba(187, 128, 9, 0.15)` | `#D29922` | `rgba(187, 128, 9, 0.4)` | 🟡 |
| **Closed** | `rgba(139, 148, 158, 0.15)` | `#8B949E` | `rgba(139, 148, 158, 0.4)` | ⚪ |
| **Draft** | `rgba(88, 166, 255, 0.15)` | `#58A6FF` | `rgba(88, 166, 255, 0.4)` | 🔵 |
| **Pending** | `rgba(187, 128, 9, 0.15)` | `#D29922` | `rgba(187, 128, 9, 0.4)` | 🟡 |
| **Completed** | `rgba(46, 160, 67, 0.15)` | `#3FB950` | `rgba(46, 160, 67, 0.4)` | 🟢 |
| **Cancelled** | `rgba(218, 54, 51, 0.15)` | `#F85149` | `rgba(218, 54, 51, 0.4)` | 🔴 |

### 1.6 Цвета категорий культур (Crop Category Colors)

| Категория | Цвет | Фон бейджа | Текст |
|-----------|------|------------|-------|
| **Зерно** | `#E3B341` | `rgba(227, 179, 65, 0.15)` | `#E3B341` |
| **Масличные** | `#D29922` | `rgba(210, 153, 34, 0.15)` | `#D29922` |
| **Бобовые** | `#7EE787` | `rgba(126, 231, 135, 0.15)` | `#7EE787` |
| **Технические** | `#79C0FF` | `rgba(121, 192, 255, 0.15)` | `#79C0FF` |
| **Кормовые** | `#A371F7` | `rgba(163, 113, 247, 0.15)` | `#A371F7` |

### 1.7 Приоритетные индикаторы (Priority Indicators)

| Приоритет | Цвет | Использование |
|-----------|------|---------------|
| **High** | `#F85149` | 🔴 Красный |
| **Medium** | `#D29922` | 🟡 Жёлтый |
| **Low** | `#3FB950` | 🟢 Зелёный |

---

## 2. ТИПОГРАФИКА (Typography)

### 2.1 Шрифты (Font Families)

| Назначение | Шрифт | Fallback |
|------------|-------|----------|
| **Заголовки** | `Inter` | `system-ui, -apple-system, sans-serif` |
| **Body текст** | `Inter` | `system-ui, -apple-system, sans-serif` |
| **Цифры/Цены** | `JetBrains Mono` | `SF Mono, Monaco, monospace` |
| **Моноширинный** | `JetBrains Mono` | `Consolas, monospace` |

### 2.2 Размеры шрифтов (Font Sizes)

| Токен | Размер | Line Height | Letter Spacing | Использование |
|-------|--------|-------------|----------------|---------------|
| `--text-h1` | `32px / 2rem` | `40px / 2.5rem` | `-0.02em` | Главный заголовок страницы |
| `--text-h2` | `24px / 1.5rem` | `32px / 2rem` | `-0.01em` | Заголовок секции |
| `--text-h3` | `20px / 1.25rem` | `28px / 1.75rem` | `-0.01em` | Подзаголовок |
| `--text-h4` | `16px / 1rem` | `24px / 1.5rem` | `0` | Карточка заголовок |
| `--text-body` | `14px / 0.875rem` | `22px / 1.375rem` | `0` | Основной текст |
| `--text-body-sm` | `13px / 0.8125rem` | `20px / 1.25rem` | `0` | Вторичный текст |
| `--text-small` | `12px / 0.75rem` | `18px / 1.125rem` | `0.01em` | Подписи, лейблы |
| `--text-caption` | `11px / 0.6875rem` | `16px / 1rem` | `0.02em` | Мелкий текст |

### 2.3 Веса шрифтов (Font Weights)

| Токен | Значение | Использование |
|-------|----------|---------------|
| `--font-regular` | `400` | Обычный текст |
| `--font-medium` | `500` | Акцентный текст |
| `--font-semibold` | `600` | Заголовки, кнопки |
| `--font-bold` | `700` | Главные заголовки, цены |

### 2.4 Типографические паттерны

#### Заголовки
```css
.h1 {
  font-family: var(--font-heading);
  font-size: var(--text-h1);
  font-weight: var(--font-bold);
  line-height: 2.5rem;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.h2 {
  font-family: var(--font-heading);
  font-size: var(--text-h2);
  font-weight: var(--font-semibold);
  line-height: 2rem;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.h3 {
  font-family: var(--font-heading);
  font-size: var(--text-h3);
  font-weight: var(--font-semibold);
  line-height: 1.75rem;
  letter-spacing: -0.01em;
  color: var(--text-primary);
}

.h4 {
  font-family: var(--font-heading);
  font-size: var(--text-h4);
  font-weight: var(--font-semibold);
  line-height: 1.5rem;
  color: var(--text-primary);
}
```

#### Цены и числа
```css
.price {
  font-family: var(--font-mono);
  font-size: var(--text-h3);
  font-weight: var(--font-bold);
  line-height: 1.75rem;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.price-secondary {
  font-family: var(--font-mono);
  font-size: var(--text-body);
  font-weight: var(--font-medium);
  line-height: 1.375rem;
  color: var(--text-secondary);
  font-variant-numeric: tabular-nums;
}
```

#### Body текст
```css
.body {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-regular);
  line-height: 1.375rem;
  color: var(--text-primary);
}

.body-secondary {
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--font-regular);
  line-height: 1.375rem;
  color: var(--text-secondary);
}
```

---

## 3. SPACING СИСТЕМА

### 3.1 Базовый unit

```css
--space-unit: 4px;
```

### 3.2 Шкала отступов

| Токен | Значение | rem | Использование |
|-------|----------|-----|---------------|
| `--space-0` | `0px` | `0` | - |
| `--space-1` | `4px` | `0.25rem` | Минимальные отступы |
| `--space-2` | `8px` | `0.5rem` | Gap между иконками |
| `--space-3` | `12px` | `0.75rem` | Compact padding |
| `--space-4` | `16px` | `1rem` | Стандартный gap |
| `--space-5` | `20px` | `1.25rem` | Medium padding |
| `--space-6` | `24px` | `1.5rem` | Карточка padding |
| `--space-8` | `32px` | `2rem` | Секция padding |
| `--space-10` | `40px` | `2.5rem` | Large padding |
| `--space-12` | `48px` | `3rem` | XL padding |
| `--space-16` | `64px` | `4rem` | Section spacing |
| `--space-20` | `80px` | `5rem` | XL section |
| `--space-24` | `96px` | `6rem` | XXL section |

### 3.3 Padding для компонентов

| Компонент | Padding |
|-----------|---------|
| **Карточка sm** | `12px` (`--space-3`) |
| **Карточка md** | `16px` (`--space-4`) |
| **Карточка lg** | `24px` (`--space-6`) |
| **Кнопка sm** | `6px 12px` |
| **Кнопка md** | `8px 16px` |
| **Кнопка lg** | `12px 24px` |
| **Инпут sm** | `6px 12px` |
| **Инпут md** | `10px 14px` |
| **Инпут lg** | `12px 16px` |
| **Таб** | `8px 16px` |
| **Бейдж** | `4px 10px` |
| **Chip** | `6px 12px` |

### 3.4 Gap между элементами

| Контекст | Gap |
|----------|-----|
| **Inline элементы** | `8px` (`--space-2`) |
| **Форма поля** | `16px` (`--space-4`) |
| **Карточки grid** | `16px` (`--space-4`) |
| **Секции** | `24px` (`--space-6`) |
| **Большие секции** | `32px` (`--space-8`) |

---

## 4. КОМПОНЕНТЫ

### 4.1 Кнопки (Buttons)

#### Размеры кнопок

| Размер | Height | Padding | Font Size | Font Weight |
|--------|--------|---------|-----------|-------------|
| **sm** | `32px` | `6px 12px` | `12px` | `500` |
| **md** | `40px` | `8px 16px` | `14px` | `500` |
| **lg** | `48px` | `12px 24px` | `14px` | `500` |

#### Варианты кнопок

**Primary Button**
```css
.btn-primary {
  background: var(--brand-500);
  color: var(--text-inverse);
  border: 1px solid transparent;
  border-radius: 8px;
  font-weight: 500;
  transition: all 150ms ease;
}

.btn-primary:hover {
  background: var(--brand-600);
}

.btn-primary:active {
  background: var(--brand-700);
}

.btn-primary:disabled {
  background: var(--brand-900);
  color: var(--text-disabled);
  cursor: not-allowed;
}
```

**Secondary Button**
```css
.btn-secondary {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border: 1px solid var(--border-default);
  border-radius: 8px;
  font-weight: 500;
  transition: all 150ms ease;
}

.btn-secondary:hover {
  background: var(--bg-elevated-hover);
  border-color: var(--border-strong);
}

.btn-secondary:active {
  background: var(--bg-tertiary);
}

.btn-secondary:disabled {
  background: var(--bg-secondary);
  color: var(--text-disabled);
  border-color: var(--border-subtle);
  cursor: not-allowed;
}
```

**Tertiary Button (Ghost)**
```css
.btn-tertiary {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid transparent;
  border-radius: 8px;
  font-weight: 500;
  transition: all 150ms ease;
}

.btn-tertiary:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}

.btn-tertiary:active {
  background: var(--bg-tertiary);
}
```

**Danger Button**
```css
.btn-danger {
  background: var(--danger-500);
  color: #FFFFFF;
  border: 1px solid transparent;
  border-radius: 8px;
  font-weight: 500;
  transition: all 150ms ease;
}

.btn-danger:hover {
  background: var(--danger-600);
}

.btn-danger:active {
  background: #9E1B16;
}
```

**Ghost Button**
```css
.btn-ghost {
  background: transparent;
  color: var(--brand-400);
  border: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 150ms ease;
}

.btn-ghost:hover {
  background: rgba(63, 185, 80, 0.1);
}
```

#### Loading состояние
```css
.btn-loading {
  position: relative;
  color: transparent;
  pointer-events: none;
}

.btn-loading::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top-color: currentColor;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

### 4.2 Инпуты (Inputs)

#### Размеры инпутов

| Размер | Height | Padding | Font Size |
|--------|--------|---------|-----------|
| **sm** | `32px` | `6px 12px` | `13px` |
| **md** | `40px` | `10px 14px` | `14px` |
| **lg** | `48px` | `12px 16px` | `14px` |

#### Базовый инпут
```css
.input {
  background: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-default);
  border-radius: 8px;
  font-size: 14px;
  line-height: 1.5;
  transition: all 150ms ease;
  outline: none;
}

.input::placeholder {
  color: var(--text-muted);
}

.input:hover {
  border-color: var(--border-strong);
}

.input:focus {
  border-color: var(--brand-400);
  box-shadow: 0 0 0 3px rgba(63, 185, 80, 0.15);
}

.input:disabled {
  background: var(--bg-secondary);
  color: var(--text-disabled);
  border-color: var(--border-subtle);
  cursor: not-allowed;
}

.input-error {
  border-color: var(--danger-500);
}

.input-error:focus {
  border-color: var(--danger-500);
  box-shadow: 0 0 0 3px rgba(218, 54, 51, 0.15);
}
```

#### Инпут с лейблом
```css
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-hint {
  font-size: 12px;
  color: var(--text-muted);
}

.form-error {
  font-size: 12px;
  color: var(--danger-400);
}
```

#### Числовой инпут
```css
.input-number {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
```

#### Селект
```css
.select {
  appearance: none;
  background: var(--bg-primary) url("data:image/svg+xml,...") no-repeat right 12px center;
  background-size: 16px;
  padding-right: 40px;
}
```

### 4.3 Переключатели (Switches & Toggles)

#### Toggle Switch
```css
.toggle {
  width: 44px;
  height: 24px;
  background: var(--border-default);
  border-radius: 12px;
  position: relative;
  cursor: pointer;
  transition: background 150ms ease;
}

.toggle::after {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  top: 2px;
  left: 2px;
  transition: transform 150ms ease;
}

.toggle.active {
  background: var(--brand-500);
}

.toggle.active::after {
  transform: translateX(20px);
}

.toggle.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

#### Radio Button
```css
.radio {
  width: 18px;
  height: 18px;
  border: 2px solid var(--border-default);
  border-radius: 50%;
  cursor: pointer;
  transition: all 150ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radio:hover {
  border-color: var(--border-strong);
}

.radio.checked {
  border-color: var(--brand-500);
  border-width: 5px;
}

.radio.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

#### Checkbox
```css
.checkbox {
  width: 18px;
  height: 18px;
  border: 2px solid var(--border-default);
  border-radius: 4px;
  cursor: pointer;
  transition: all 150ms ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox:hover {
  border-color: var(--border-strong);
}

.checkbox.checked {
  background: var(--brand-500);
  border-color: var(--brand-500);
}

.checkbox.checked::after {
  content: '✓';
  color: white;
  font-size: 12px;
}
```

#### Tabs
```css
.tabs {
  display: flex;
  gap: 4px;
  background: var(--bg-secondary);
  padding: 4px;
  border-radius: 10px;
}

.tab {
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: 8px;
  cursor: pointer;
  transition: all 150ms ease;
  border: none;
  background: transparent;
}

.tab:hover {
  color: var(--text-primary);
}

.tab.active {
  background: var(--bg-elevated);
  color: var(--text-primary);
}

.tab.disabled {
  color: var(--text-disabled);
  cursor: not-allowed;
}
```

#### Segmented Control
```css
.segmented-control {
  display: inline-flex;
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);
  border-radius: 8px;
  overflow: hidden;
}

.segment {
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 150ms ease;
  border: none;
  background: transparent;
  border-right: 1px solid var(--border-default);
}

.segment:last-child {
  border-right: none;
}

.segment:hover {
  color: var(--text-primary);
  background: var(--bg-tertiary);
}

.segment.active {
  background: var(--bg-elevated);
  color: var(--text-primary);
}
```

### 4.4 Карточки (Cards)

#### Базовая карточка
```css
.card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 16px;
  transition: all 150ms ease;
}

.card:hover {
  border-color: var(--border-strong);
}
```

#### Deal Card (Карточка сделки)
```css
.deal-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 150ms ease;
  cursor: pointer;
}

.deal-card:hover {
  border-color: var(--border-strong);
  background: var(--bg-elevated-hover);
}

.deal-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.deal-card-indicator {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.deal-card-indicator.green {
  background: var(--success-400);
}

.deal-card-indicator.yellow {
  background: var(--warning-400);
}

.deal-card-indicator.red {
  background: var(--danger-400);
}

.deal-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.deal-card-type {
  font-size: 12px;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.deal-card-price {
  font-family: var(--font-mono);
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.deal-card-price-note {
  font-size: 12px;
  color: var(--text-muted);
}

.deal-card-location {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--text-secondary);
}

.deal-card-volume {
  font-family: var(--font-mono);
  font-weight: 500;
  color: var(--text-primary);
}
```

#### Calculator Section Card
```css
.calc-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 20px;
}

.calc-card-header {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-subtle);
}
```

#### Stats Card
```css
.stats-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stats-card-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.stats-card-value {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.stats-card-value.positive {
  color: var(--success-400);
}

.stats-card-value.negative {
  color: var(--danger-400);
}

.stats-card-change {
  font-size: 12px;
  color: var(--text-muted);
}
```

### 4.5 Таблицы (Tables)

#### Таблица
```css
.table-container {
  overflow-x: auto;
  border: 1px solid var(--border-default);
  border-radius: 12px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.table-header {
  background: var(--bg-secondary);
}

.table-header-cell {
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;
  color: var(--text-secondary);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid var(--border-default);
  white-space: nowrap;
}

.table-header-cell.sortable {
  cursor: pointer;
  user-select: none;
}

.table-header-cell.sortable:hover {
  color: var(--text-primary);
}

.table-row {
  border-bottom: 1px solid var(--border-subtle);
  transition: background 150ms ease;
}

.table-row:last-child {
  border-bottom: none;
}

.table-row:hover {
  background: var(--bg-elevated);
}

.table-row.selected {
  background: rgba(63, 185, 80, 0.08);
}

.table-cell {
  padding: 14px 16px;
  color: var(--text-primary);
  vertical-align: middle;
}

.table-cell.numeric {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.table-cell.secondary {
  color: var(--text-secondary);
}
```

### 4.6 Бейджи и статусы (Badges)

#### Статусный бейдж
```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.badge-success {
  background: rgba(46, 160, 67, 0.15);
  color: var(--success-400);
}

.badge-success .badge-dot {
  background: var(--success-400);
}

.badge-warning {
  background: rgba(187, 128, 9, 0.15);
  color: var(--warning-400);
}

.badge-warning .badge-dot {
  background: var(--warning-400);
}

.badge-danger {
  background: rgba(218, 54, 51, 0.15);
  color: var(--danger-400);
}

.badge-danger .badge-dot {
  background: var(--danger-400);
}

.badge-info {
  background: rgba(88, 166, 255, 0.15);
  color: var(--info-400);
}

.badge-info .badge-dot {
  background: var(--info-400);
}

.badge-neutral {
  background: rgba(139, 148, 158, 0.15);
  color: var(--text-secondary);
}
```

#### Категорийный бейдж
```css
.badge-category {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.badge-grain {
  background: rgba(227, 179, 65, 0.15);
  color: #E3B341;
}

.badge-oil {
  background: rgba(210, 153, 34, 0.15);
  color: #D29922;
}

.badge-legume {
  background: rgba(126, 231, 135, 0.15);
  color: #7EE787;
}
```

#### Chip Filter
```css
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 20px;
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 150ms ease;
}

.chip:hover {
  border-color: var(--border-strong);
  color: var(--text-primary);
}

.chip.active {
  background: rgba(63, 185, 80, 0.15);
  border-color: var(--brand-500);
  color: var(--brand-400);
}

.chip-remove {
  width: 14px;
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
}

.chip-remove:hover {
  background: rgba(255, 255, 255, 0.1);
}
```

### 4.7 Модальные окна (Modals)

#### Overlay
```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 200ms ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

#### Modal Container
```css
.modal {
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);
  border-radius: 16px;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.4);
  max-height: 90vh;
  overflow: hidden;
  animation: slideUp 300ms cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal-sm { width: 400px; }
.modal-md { width: 520px; }
.modal-lg { width: 680px; }
.modal-xl { width: 900px; }
.modal-full { width: 95vw; }
```

#### Modal Header
```css
.modal-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border-default);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.modal-close {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 150ms ease;
}

.modal-close:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}
```

#### Modal Body
```css
.modal-body {
  padding: 24px;
  overflow-y: auto;
  max-height: calc(90vh - 140px);
}
```

#### Modal Footer
```css
.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid var(--border-default);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
```

### 4.8 Фильтры (Filters)

#### Dropdown Filter
```css
.filter-dropdown {
  position: relative;
}

.filter-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 150ms ease;
}

.filter-trigger:hover {
  border-color: var(--border-strong);
}

.filter-menu {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  min-width: 200px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.3);
  z-index: 100;
  overflow: hidden;
}

.filter-option {
  padding: 10px 14px;
  font-size: 14px;
  color: var(--text-primary);
  cursor: pointer;
  transition: background 150ms ease;
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-option:hover {
  background: var(--bg-elevated);
}

.filter-option.selected {
  background: rgba(63, 185, 80, 0.1);
}
```

#### Date Range Filter
```css
.date-range {
  display: flex;
  align-items: center;
  gap: 8px;
}

.date-input {
  padding: 8px 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-primary);
  font-family: var(--font-mono);
}

.date-separator {
  color: var(--text-muted);
}
```

---

## 5. СОСТОЯНИЯ ИНТЕРФЕЙСА

### 5.1 Empty State
```css
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 24px;
  text-align: center;
}

.empty-state-icon {
  width: 64px;
  height: 64px;
  margin-bottom: 20px;
  color: var(--text-muted);
}

.empty-state-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.empty-state-description {
  font-size: 14px;
  color: var(--text-secondary);
  max-width: 400px;
  margin-bottom: 20px;
}
```

### 5.2 Loading State (Skeleton)
```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--bg-elevated) 25%,
    var(--bg-tertiary) 50%,
    var(--bg-elevated) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.skeleton-text {
  height: 14px;
  margin-bottom: 8px;
}

.skeleton-text-sm {
  height: 12px;
  width: 60%;
}

.skeleton-title {
  height: 20px;
  width: 40%;
  margin-bottom: 16px;
}

.skeleton-card {
  height: 120px;
  border-radius: 12px;
}

.skeleton-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
```

### 5.3 Error State
```css
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
}

.error-state-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  color: var(--danger-400);
}

.error-state-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.error-state-description {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.error-state-code {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  padding: 8px 16px;
  background: var(--bg-elevated);
  border-radius: 6px;
  margin-bottom: 20px;
}
```

### 5.4 Success State
```css
.success-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
}

.success-state-icon {
  width: 64px;
  height: 64px;
  margin-bottom: 20px;
  color: var(--success-400);
}

.success-state-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.success-state-description {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 24px;
}
```

### 5.5 Toast Notifications
```css
.toast-container {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1100;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.3);
  min-width: 320px;
  max-width: 480px;
  animation: slideInRight 300ms ease;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.toast-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.toast-content {
  flex: 1;
}

.toast-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.toast-message {
  font-size: 13px;
  color: var(--text-secondary);
}

.toast-close {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  cursor: pointer;
  color: var(--text-muted);
  transition: all 150ms ease;
}

.toast-close:hover {
  color: var(--text-primary);
  background: var(--bg-elevated);
}

.toast-success {
  border-left: 3px solid var(--success-400);
}

.toast-error {
  border-left: 3px solid var(--danger-400);
}

.toast-warning {
  border-left: 3px solid var(--warning-400);
}

.toast-info {
  border-left: 3px solid var(--info-400);
}
```

---

## 6. ТЕНИ И ЭФФЕКТЫ

### 6.1 Тени
```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.2);
--shadow-md: 0 4px 8px rgba(0, 0, 0, 0.25);
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.3);
--shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.35);
--shadow-focus: 0 0 0 3px rgba(63, 185, 80, 0.15);
```

### 6.2 Скругления
```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;
```

### 6.3 Переходы
```css
--transition-fast: 100ms ease;
--transition-base: 150ms ease;
--transition-slow: 250ms ease;
--transition-bounce: 300ms cubic-bezier(0.16, 1, 0.3, 1);
```

---

## 7. Z-INDEX ШКАЛА

```css
--z-dropdown: 100;
--z-sticky: 200;
--z-modal-backdrop: 300;
--z-modal: 400;
--z-popover: 500;
--z-tooltip: 600;
--z-toast: 700;
```

---

## 8. CSS VARIABLES (Полный набор)

```css
:root {
  /* Backgrounds */
  --bg-primary: #0D1117;
  --bg-secondary: #161B22;
  --bg-tertiary: #1C2128;
  --bg-elevated: #21262D;
  --bg-elevated-hover: #2D333B;
  --bg-overlay: rgba(0, 0, 0, 0.7);
  --bg-light-zone: #F6F8FA;

  /* Text */
  --text-primary: #F0F6FC;
  --text-secondary: #8B949E;
  --text-muted: #6E7681;
  --text-disabled: #484F58;
  --text-inverse: #0D1117;
  --text-brand: #3FB950;

  /* Brand */
  --brand-50: #DAFBE1;
  --brand-100: #ACEEBB;
  --brand-200: #7FD899;
  --brand-300: #56D364;
  --brand-400: #3FB950;
  --brand-500: #2EA043;
  --brand-600: #238636;
  --brand-700: #1F6F3B;
  --brand-800: #1A5F34;
  --brand-900: #144D2B;

  /* Success */
  --success-50: #DAFBE1;
  --success-400: #3FB950;
  --success-500: #2EA043;
  --success-600: #238636;

  /* Warning */
  --warning-50: #FFF8C5;
  --warning-400: #D29922;
  --warning-500: #BB8009;
  --warning-600: #9E6A03;

  /* Danger */
  --danger-50: #FFEBE9;
  --danger-400: #F85149;
  --danger-500: #DA3633;
  --danger-600: #B62318;

  /* Info */
  --info-50: #DDF4FF;
  --info-400: #58A6FF;
  --info-500: #388BFD;
  --info-600: #1F6FEB;

  /* Borders */
  --border-default: #30363D;
  --border-subtle: #21262D;
  --border-strong: #8B949E;
  --border-brand: #3FB950;
  --divider: #21262D;

  /* Typography */
  --font-heading: 'Inter', system-ui, -apple-system, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'SF Mono', Monaco, monospace;

  /* Font Sizes */
  --text-h1: 2rem;
  --text-h2: 1.5rem;
  --text-h3: 1.25rem;
  --text-h4: 1rem;
  --text-body: 0.875rem;
  --text-body-sm: 0.8125rem;
  --text-small: 0.75rem;
  --text-caption: 0.6875rem;

  /* Font Weights */
  --font-regular: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;

  /* Spacing */
  --space-unit: 4px;
  --space-0: 0;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;

  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.25);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.3);
  --shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.35);
  --shadow-focus: 0 0 0 3px rgba(63, 185, 80, 0.15);

  /* Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast: 100ms ease;
  --transition-base: 150ms ease;
  --transition-slow: 250ms ease;
  --transition-bounce: 300ms cubic-bezier(0.16, 1, 0.3, 1);

  /* Z-Index */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal-backdrop: 300;
  --z-modal: 400;
  --z-popover: 500;
  --z-tooltip: 600;
  --z-toast: 700;
}
```

---

## 9. TAILWIND CONFIG

```javascript
// tailwind.config.js
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0D1117',
          secondary: '#161B22',
          tertiary: '#1C2128',
          elevated: '#21262D',
          'elevated-hover': '#2D333B',
        },
        text: {
          primary: '#F0F6FC',
          secondary: '#8B949E',
          muted: '#6E7681',
          disabled: '#484F58',
          inverse: '#0D1117',
        },
        brand: {
          50: '#DAFBE1',
          100: '#ACEEBB',
          200: '#7FD899',
          300: '#56D364',
          400: '#3FB950',
          500: '#2EA043',
          600: '#238636',
          700: '#1F6F3B',
          800: '#1A5F34',
          900: '#144D2B',
        },
        success: {
          50: '#DAFBE1',
          400: '#3FB950',
          500: '#2EA043',
          600: '#238636',
        },
        warning: {
          50: '#FFF8C5',
          400: '#D29922',
          500: '#BB8009',
          600: '#9E6A03',
        },
        danger: {
          50: '#FFEBE9',
          400: '#F85149',
          500: '#DA3633',
          600: '#B62318',
        },
        info: {
          50: '#DDF4FF',
          400: '#58A6FF',
          500: '#388BFD',
          600: '#1F6FEB',
        },
        border: {
          DEFAULT: '#30363D',
          subtle: '#21262D',
          strong: '#8B949E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Monaco', 'monospace'],
      },
      fontSize: {
        'h1': ['2rem', { lineHeight: '2.5rem', letterSpacing: '-0.02em' }],
        'h2': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.01em' }],
        'h3': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],
        'h4': ['1rem', { lineHeight: '1.5rem' }],
        'body': ['0.875rem', { lineHeight: '1.375rem' }],
        'body-sm': ['0.8125rem', { lineHeight: '1.25rem' }],
        'small': ['0.75rem', { lineHeight: '1.125rem', letterSpacing: '0.01em' }],
        'caption': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.02em' }],
      },
      spacing: {
        '0': '0',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.2)',
        'md': '0 4px 8px rgba(0, 0, 0, 0.25)',
        'lg': '0 8px 24px rgba(0, 0, 0, 0.3)',
        'xl': '0 16px 48px rgba(0, 0, 0, 0.35)',
        'focus': '0 0 0 3px rgba(63, 185, 80, 0.15)',
      },
      zIndex: {
        'dropdown': '100',
        'sticky': '200',
        'modal-backdrop': '300',
        'modal': '400',
        'popover': '500',
        'tooltip': '600',
        'toast': '700',
      },
    },
  },
}
```

---

*Design System создан для AGRO VELES - Premium Agro Trading Platform*
*Версия: 1.0*
*Дата: 2025*
