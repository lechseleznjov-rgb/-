# AGRO VELES — UX/UI Architecture Specification
## Профессиональная агро-трейдинговая платформа
### Версия: 2.0 | Дата: 2025

---

## 1. ОБЩАЯ КОНЦЕПЦИЯ

### 1.1 Принципы дизайна
- **Плотность информации**: Максимум данных на экране без перегруза
- **Предсказуемость**: Стандартные паттерны финансовых платформ
- **Эффективность**: Минимум кликов для ключевых операций
- **Профессионализм**: Сдержанная цветовая схема, чёткая типографика
- **Адаптивность**: Полнофункциональный интерфейс на всех устройствах

### 1.2 Цветовая схема
```
Primary:      #1E3A2F (тёмно-зелёный — основной бренд)
Secondary:    #2D5A4A (зелёный — активные элементы)
Accent:       #C9A227 (золотой — акценты, прибыль)
Background:   #0F1F1A (тёмный фон)
Surface:      #1A2E26 (поверхности, карточки)
Border:       #2D4A3E (границы)
Text Primary: #FFFFFF (основной текст)
Text Secondary:#8BA89C (вторичный текст)
Success:      #4CAF50 (положительные значения)
Warning:      #FFC107 (предупреждения)
Danger:       #F44336 (отрицательные значения)
Info:         #2196F3 (информация)
```

### 1.3 Типографика
```
Font Family:  Inter, system-ui, sans-serif
H1:           24px / 600 / 32px line-height
H2:           20px / 600 / 28px line-height
H3:           16px / 600 / 24px line-height
Body:         14px / 400 / 20px line-height
Small:        12px / 400 / 16px line-height
Micro:        11px / 500 / 14px line-height (для цифр)
Numbers:      14px / 600 / 20px line-height (tabular-nums)
```

---

## 2. СТРУКТУРА LAYOUT

### 2.1 Desktop (1440px+)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ HEADER (56px)                                                               │
│ ┌────────────┬────────────────────────────────────────┬──────────────────┐ │
│ │ Logo       │ Навигация: Сделки | Аналитика | Отчёты │ Профиль | Выход  │ │
│ └────────────┴────────────────────────────────────────┴──────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│ MAIN CONTENT AREA                                                           │
│ ┌─────────────────────────────┬───────────────────────────────────────────┐ │
│ │                             │  TAB BAR (40px)                           │ │
│ │    CALCULATOR PANEL         │  ┌──────────────┬───────────────────────┐ │ │
│ │    (520px fixed width)      │  │ Наши предл.  │ Наши запросы        │ │ │
│ │                             │  │ (active)     │                     │ │ │
│ │    [см. раздел 3]           │  └──────────────┴───────────────────────┘ │ │
│ │                             │                                           │ │
│ │                             │  ORDER BOOK PANEL                         │ │
│ │                             │  (fluid: 100% - 520px - 32px)             │ │
│ │                             │                                           │ │
│ │                             │  [см. раздел 4]                           │ │
│ │                             │                                           │ │
│ └─────────────────────────────┴───────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│ RESULTS BAR (64px) — Sticky bottom                                          │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │ Маржа/т: +1,250 ₽ | Общая: +625,000 ₽ | Маржа: 8.5% | НДС: -45,200 ₽   │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘

GRID:
- Container: max-width: 1920px, padding: 0 24px
- Gap between panels: 24px
- Calculator: 520px fixed
- Order Book: fluid (calc(100% - 520px - 24px))
- Header height: 56px
- Tab bar height: 40px
- Results bar height: 64px
- Min viewport height: 100vh
```

**[Container]** — `body > main` — `width: 100%, max-width: 1920px, margin: 0 auto, padding: 0 24px` — Центрирование контента с отступами

**[Header]** — `position: fixed, top: 0, left: 0, right: 0, z-index: 100` — `height: 56px` — Фиксированный хедер с тенью при скролле

**[Main Grid]** — `display: grid, grid-template-columns: 520px 1fr, gap: 24px, margin-top: 56px` — Двухколоночный layout

**[Calculator Panel]** — `grid-column: 1` — `width: 520px, height: calc(100vh - 56px - 64px)` — Фиксированная левая панель со скроллом

**[Order Book Area]** — `grid-column: 2` — `height: calc(100vh - 56px - 64px)` — Правая область с табами

**[Tab Bar]** — `position: sticky, top: 0` — `height: 40px` — Переключатель стаканов

**[Order Book Panel]** — `height: calc(100% - 40px)` — Область стакана со скроллом

**[Results Bar]** — `position: fixed, bottom: 0, left: 0, right: 0, z-index: 90` — `height: 64px` — Фиксированная панель результатов

---

### 2.2 Tablet (768px - 1024px)

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (52px)                                                   │
│ ┌────────┬──────────────────────────────┬────────────────────┐ │
│ │ Logo   │ Сделки | Аналитика | Отчёты  │ ☰ Меню           │ │
│ └────────┴──────────────────────────────┴────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│ TAB BAR (44px)                                                  │
│ ┌────────────────┬────────────────┬────────────────────────────┐│
│ │ Калькулятор    │ Предложения    │ Запросы                    ││
│ │ (active)       │                │                            ││
│ └────────────────┴────────────────┴────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ CONTENT AREA                                                    │
│ ┌─────────────────────────────────────────────────────────────┐ │
n│ │                                                             │ │
│ │  [Активная панель на весь экран]                            │ │
│ │                                                             │ │
│ │  - Калькулятор: вертикальный скролл                         │ │
│ │  - Стаканы: список карточек                                 │ │
│ │                                                             │ │
│ └─────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│ RESULTS BAR (56px) — Only when Calculator active                │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Маржа/т: +1,250 ₽ | Общая: +625K ₽ | Маржа: 8.5%           │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘

GRID:
- Container: padding: 0 16px
- Tab bar: 3 равные колонки
- Content: 100% width
- Results bar: только при активном калькуляторе
```

**[Header]** — `position: fixed, top: 0` — `height: 52px` — Компактный хедер с бургер-меню

**[Tab Bar]** — `position: sticky, top: 52px` — `height: 44px` — 3 таба для переключения панелей

**[Content Area]** — `margin-top: 96px (52+44), padding: 16px` — Полная ширина, вертикальный скролл

**[Calculator Panel - Tablet]** — `width: 100%, max-width: 600px, margin: 0 auto` — Центрированный калькулятор

**[Order Book Panel - Tablet]** — `width: 100%` — Полная ширина для стаканов

**[Results Bar - Tablet]** — `height: 56px` — Компактная панель результатов

---

### 2.3 Mobile (< 768px)

```
┌─────────────────────────────────────────┐
│ HEADER (48px)                           │
│ ┌────────┬────────────────────────────┐ │
│ │ Logo   │ ☰ Меню          |  👤     │ │
│ └────────┴────────────────────────────┘ │
├─────────────────────────────────────────┤
│ BOTTOM NAVIGATION (56px)                │
│ ┌──────────┬──────────┬──────────────┐ │
│ │ 💰       │ 📋       │ 🔍           │ │
│ │ Кальк.   │ Предл.   │ Запросы      │ │
│ └──────────┴──────────┴──────────────┘ │
├─────────────────────────────────────────┤
│ CONTENT AREA                            │
│ (viewport - 48px - 56px)                │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ │  [Активная панель]                  │ │
│ │                                     │ │
│ │  Мобильная оптимизация:             │ │
│ │  - Сворачиваемые секции             │ │
│ │  - Bottom sheet для деталей         │ │
│ │  - Swipe между панелями             │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ RESULTS BAR (52px) — Calculator only    │
│ ┌─────────────────────────────────────┐ │
│ │ Маржа: +1,250 ₽/т | 8.5% ▼         │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘

GRID:
- Full width, no padding on edges
- Content padding: 0 12px
- Bottom nav: fixed
- Results bar: collapsible
```

**[Header]** — `position: fixed, top: 0` — `height: 48px` — Минималистичный хедер

**[Bottom Navigation]** — `position: fixed, bottom: 56px (when results hidden) or 108px` — `height: 56px` — 3 основных раздела

**[Content Area]** — `margin-top: 48px, margin-bottom: 112px (56+56)` — Область контента

**[Results Bar - Mobile]** — `height: 52px` — Компактная, сворачиваемая панель

**[Swipe Gesture]** — `touch-action: pan-y` — Свайп влево/вправо для переключения панелей

---

## 3. ЛЕВАЯ ЧАСТЬ — КАЛЬКУЛЯТОР СДЕЛОК

### 3.1 Структура секций (сверху вниз)

```
┌─────────────────────────────────────────┐
│ CALCULATOR HEADER (48px)                │
│ ┌─────────────────────────────────────┐ │
│ │ ⚙️ Калькулятор сделок      [сброс] │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ DEAL MODE SECTION (64px)                │
│ ┌─────────────────────────────────────┐ │
│ │ Режим: [Трейдер ▼] [Агент]          │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ PRICE SECTION (expanded: 200px)         │
│ ┌─────────────────────────────────────┐ │
│ │ ▼ ЦЕНЫ                              │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ Продавец, ₽/т    [_______] [НДС]│ │ │
│ │ │ [ОСНО] [УСН ▼]                  │ │ │
│ │ │                                 │ │ │
│ │ │ Покупатель, ₽/т  [_______] [НДС]│ │ │
│ │ │                                 │ │ │
│ │ │ Прочие расходы   [_______] [НДС]│ │ │
│ │ └─────────────────────────────────┘ │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ VOLUME SECTION (56px)                   │
│ ┌─────────────────────────────────────┐ │
│ │ Объём, тонн          [________]    │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ LOGISTICS SECTION (expanded: 240px)     │
│ ┌─────────────────────────────────────┐ │
│ │ ▼ ЛОГИСТИКА                    [🗺] │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ Погрузка: [_______________]    │ │ │
│ │ │ Выгрузка: [_______________]    │ │ │
│ │ │                                 │ │ │
│ │ │ Расстояние: [____] км          │ │ │
│ │ │ Тариф: [____] ₽/км/т (3-5)     │ │ │
│ │ │                                 │ │ │
│ │ │ Стоимость: [________] ₽/т [НДС]│ │ │
│ │ └─────────────────────────────────┘ │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ FINANCE SECTION (expanded: 140px)       │
│ ┌─────────────────────────────────────┐ │
│ │ ▼ ФИНАНСИРОВАНИЕ                    │ │
│ │ ┌─────────────────────────────────┐ │ │
│ │ │ Постоплата: [__] дней (0=пред) │ │ │
│ │ │ Ставка: [___] % годовых (18%)  │ │ │
│ │ │ Стоимость денег: [auto-calc]   │ │ │
│ │ └─────────────────────────────────┘ │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ PARTNER SECTION (72px)                  │
│ ┌─────────────────────────────────────┐ │
│ │ [ ] Предложить реализацию AGROVELES │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│ SPACER (24px)                           │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
Scrollable area: 520px × calc(100vh - 120px)
```

### 3.2 Детальное описание элементов

#### 3.2.1 Calculator Header
**[Header Container]** — `position: sticky, top: 0` — `width: 100%, height: 48px, padding: 0 16px` — Залипает при скролле

**[Title]** — `flex: 1` — `font: 16px/600, color: #FFFFFF` — "⚙️ Калькулятор сделок"

**[Reset Button]** — `position: absolute, right: 16px` — `width: auto, height: 32px, padding: 0 12px` — "Сбросить" — Сбрасывает все поля в дефолт

---

#### 3.2.2 Deal Mode Section
**[Section Container]** — `width: 100%, height: 64px, padding: 12px 16px` — Серая подложка #1A2E26

**[Label]** — `display: block, margin-bottom: 8px` — `font: 12px/400, color: #8BA89C` — "Режим сделки"

**[Mode Toggle]** — `display: flex, gap: 8px` — `width: 100%, height: 32px`

**[Mode Button - Active]** — `flex: 1` — `height: 32px, border-radius: 6px, background: #2D5A4A, border: 1px solid #4CAF50` — "Трейдер" — Выбранный режим

**[Mode Button - Inactive]** — `flex: 1` — `height: 32px, border-radius: 6px, background: transparent, border: 1px solid #2D4A3E` — "Агент" — Неактивный режим

**Behavior**: Click переключает режим, меняет доступность полей:
- Трейдер: доступны все поля
- Агент: скрыты поля покупателя, показывается комиссия

---

#### 3.2.3 Price Section (Collapsible)
**[Section Container]** — `width: 100%, margin-top: 8px` — Секция с заголовком

**[Section Header]** — `width: 100%, height: 44px, padding: 0 16px, cursor: pointer` — Кликабельный заголовок

**[Collapse Icon]** — `display: inline-block` — `width: 16px, margin-right: 8px` — "▼" (rotates 90° when collapsed)

**[Section Title]** — `font: 14px/600, color: #FFFFFF` — "ЦЕНЫ"

**[Section Content]** — `width: 100%, padding: 12px 16px 16px` — Раскрывающийся контент

---

##### Поле "Продавец"
**[Field Container]** — `width: 100%, margin-bottom: 12px` — Группа поля

**[Label Row]** — `display: flex, justify-content: space-between` — Строка с лейблом

**[Label]** — `font: 12px/400, color: #8BA89C` — "Продавец, ₽/т"

**[Input Group]** — `display: flex, gap: 8px, margin-top: 6px` — Группа инпута и переключателя

**[Input]** — `flex: 1` — `height: 40px, padding: 0 12px, border-radius: 6px, border: 1px solid #2D4A3E, background: #0F1F1A, font: 14px/600 tabular-nums` — Числовой ввод

**[VAT Toggle]** — `display: flex, gap: 4px` — Переключатель НДС

**[VAT Button - Active]** — `width: 48px, height: 40px, border-radius: 6px, background: #2D5A4A, border: 1px solid #4CAF50, font: 11px/500` — "с НДС"

**[VAT Button - Inactive]** — `width: 48px, height: 40px, border-radius: 6px, background: transparent, border: 1px solid #2D4A3E, font: 11px/500, color: #8BA89C` — "без НДС"

---

##### Налоговый режим продавца
**[Tax Toggle]** — `display: flex, gap: 8px, margin-top: 8px` — Переключатель налогового режима

**[Tax Button - Active]** — `height: 28px, padding: 0 12px, border-radius: 4px, background: #1E3A2F, border: 1px solid #C9A227, font: 12px/500` — "ОСНО" — Показывается только когда нужно

**[Tax Button - Inactive]** — `height: 28px, padding: 0 12px, border-radius: 4px, background: transparent, border: 1px solid #2D4A3E, font: 12px/500, color: #8BA89C` — "УСН"

**Behavior**: Показывается только если продавец "с НДС". При УСН — НДС не к вычету.

---

##### Поле "Покупатель"
**[Field Container]** — `width: 100%, margin-bottom: 12px` — Аналогично "Продавец"

**[Label]** — "Покупатель, ₽/т"

**Behavior**: Скрывается в режиме "Агент"

---

##### Поле "Прочие расходы"
**[Field Container]** — `width: 100%` — Аналогично предыдущим

**[Label]** — "Прочие расходы, ₽/т"

**[Hint]** — `font: 11px/400, color: #8BA89C, margin-top: 4px` — "Таможня, лаборатория, хранение"

---

#### 3.2.4 Volume Section
**[Section Container]** — `width: 100%, height: 56px, padding: 12px 16px, margin-top: 8px` — Компактная секция

**[Label]** — `display: inline-block, width: 120px` — `font: 12px/400, color: #8BA89C` — "Объём, тонн"

**[Input]** — `width: 160px, height: 36px` — Числовой ввод с форматированием

**[Quick Select]** — `display: flex, gap: 4px, margin-left: 8px` — Быстрый выбор

**[Quick Button]** — `width: 48px, height: 28px, border-radius: 4px, background: #1A2E26, border: 1px solid #2D4A3E, font: 11px/500` — "100" | "500" | "1000"

---

#### 3.2.5 Logistics Section (Collapsible)
**[Section Header]** — Аналогично Price Section

**[Map Button]** — `position: absolute, right: 16px` — `width: 32px, height: 32px, border-radius: 6px` — "🗺" — Открывает Яндекс Карты

---

##### Поля логистики
**[Location Input Group]** — `width: 100%, margin-bottom: 12px` — Группа локаций

**[Location Field]** — `width: 100%, margin-bottom: 8px` — Поле ввода локации

**[Label]** — `font: 12px/400, color: #8BA89C` — "Точка погрузки" / "Точка выгрузки"

**[Input with Icon]** — `width: 100%, height: 40px, padding: 0 12px 0 36px` — Инпут с иконкой геолокации

**[Distance & Rate Row]** — `display: grid, grid-template-columns: 1fr 1fr, gap: 12px` — Строка с расстоянием и тарифом

**[Distance Input]** — `width: 100%, height: 40px` — "Расстояние, км"

**[Rate Input]** — `width: 100%, height: 40px` — "Тариф, ₽/км/т"

**[Rate Hint]** — `font: 11px/400, color: #8BA89C` — "Рыночный ориентир: 3–5 ₽/км/т"

---

##### Стоимость логистики (auto-calculated)
**[Calculated Field]** — `width: 100%, margin-top: 12px, padding: 12px, background: #1A2E26, border-radius: 6px` — Вычисляемое поле

**[Label]** — `font: 12px/400, color: #8BA89C` — "Стоимость логистики, ₽/т"

**[Value]** — `font: 16px/600 tabular-nums, color: #FFFFFF` — "1,750.00" — Авто-расчёт

**[Formula Hint]** — `font: 11px/400, color: #8BA89C` — "= расстояние × тариф"

**[VAT Toggle]** — `margin-top: 8px` — Переключатель НДС для логистики

---

#### 3.2.6 Finance Section (Collapsible)
**[Section Header]** — Аналогично предыдущим

**[Postpayment Input]** — `width: 100%, height: 40px` — "Постоплата, дней"

**[Hint]** — `font: 11px/400, color: #8BA89C` — "0 = предоплата"

**[Rate Input]** — `width: 100%, height: 40px, margin-top: 12px` — "Ставка финансирования, % годовых"

**[Default Badge]** — `display: inline-block, margin-left: 8px, padding: 2px 6px, border-radius: 4px, background: #2D5A4A, font: 11px/500` — "18%" — Дефолтное значение

**[Calculated Cost]** — `width: 100%, margin-top: 12px, padding: 12px, background: #1A2E26, border-radius: 6px` — Вычисляемое поле

**[Label]** — `font: 12px/400, color: #8BA89C` — "Стоимость денег на период постоплаты"

**[Value]** — `font: 16px/600 tabular-nums, color: #C9A227` — "45.20" — Авто-расчёт

---

#### 3.2.7 Partner Section
**[Section Container]** — `width: 100%, padding: 16px, margin-top: 8px` — Секция партнёрства

**[Checkbox]** — `display: flex, align-items: center, gap: 12px` — Чекбокс

**[Checkbox Input]** — `width: 20px, height: 20px, border-radius: 4px, border: 2px solid #2D4A3E` — Кастомный чекбокс

**[Label]** — `font: 14px/400, color: #FFFFFF` — "Предложить реализацию AGROVELES"

**[Hint]** — `font: 11px/400, color: #8BA89C, margin-left: 32px` — "Наша команда свяжется с вами"

---

### 3.3 Результаты расчёта (Results Bar)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ RESULTS BAR (64px)                                                          │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │                                                                         │ │
│ │  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  ┌──────────┐          │ │
│ │  │ Маржа/т     │  │ Общая маржа │  │ Маржа %  │  │ Стоим.   │  [📧]   │ │
│ │  │ +1,250.50   │  │ +625,250    │  │ 8.52%    │  │ денег    │  Отпр.  │ │
│ │  │ ₽/т         │  │ ₽           │  │           │  │ 45.20    │         │ │
│ │  │             │  │             │  │           │  │ ₽/т      │         │ │
│ │  └─────────────┘  └─────────────┘  └──────────┘  └──────────┘          │ │
│ │                                                                         │ │
│ │  [Показать детали ▼]                                                   │ │
│ │                                                                         │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

**[Results Bar Container]** — `position: fixed, bottom: 0, left: 0, right: 0, z-index: 90` — `height: 64px, padding: 0 24px, background: #1A2E26, border-top: 1px solid #2D4A3E` — Фиксированная панель

**[Results Grid]** — `display: flex, align-items: center, gap: 24px, height: 100%` — Горизонтальное расположение

**[Result Card]** — `display: flex, flex-direction: column, gap: 2px` — Карточка показателя

**[Result Label]** — `font: 11px/400, color: #8BA89C` — Название показателя

**[Result Value - Positive]** — `font: 16px/600 tabular-nums, color: #4CAF50` — Положительное значение

**[Result Value - Negative]** — `font: 16px/600 tabular-nums, color: #F44336` — Отрицательное значение

**[Result Unit]** — `font: 11px/400, color: #8BA89C` — Единица измерения

**[Send Button]** — `margin-left: auto` — `width: 40px, height: 40px, border-radius: 8px, background: #2D5A4A` — "📧" — Отправить расчёт

**[Details Toggle]** — `display: none (desktop)` / `display: block (mobile)` — "Показать детали" — Раскрывает полную таблицу

---

##### Детальная таблица результатов (mobile expanded)
```
┌─────────────────────────────────────────┐
│ ДЕТАЛЬНЫЙ РАСЧЁТ                        │
├─────────────────────────────────────────┤
│ Показатель              │ Значение      │
├─────────────────────────┼───────────────┤
│ Маржа на тонну          │ +1,250.50 ₽/т │
│ Общая маржа (чистая)    │ +625,250 ₽    │
│ Маржа % (чистая)        │ 8.52%         │
│ Валовая маржа           │ +750,300 ₽    │
│ Стоимость денег         │ 45.20 ₽/т     │
│ НДС к уплате            │ -125,050 ₽    │
│ Себестоимость с НДС     │ 13,450.00 ₽/т │
│ Цена реализации с НДС   │ 14,700.50 ₽/т │
└─────────────────────────────────────────┘
```

---

## 4. ПРАВАЯ ЧАСТЬ — СТАКАНЫ (ORDER BOOKS)

### 4.1 Общая структура

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TAB BAR (40px)                                                              │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │ ┌──────────────────┐  ┌──────────────────┐                              │ │
│ │ │ НАШИ ПРЕДЛОЖЕНИЯ │  │ НАШИ ЗАПРОСЫ     │                              │ │
│ │ │ [12]  active     │  │ [8]              │                              │ │
│ │ └──────────────────┘  └──────────────────┘                              │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│ TOOLBAR (48px)                                                              │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │ 🔍 [Поиск...]  [Фильтры ▼]  [Сорт: Цена ▼]  [Вид: 📋|📊]               │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│ ORDER BOOK CONTENT                                                          │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │                                                                         │ │
│ │  ┌─────────────────────────────────────────────────────────────────┐   │ │
│ │  │ 🟢 Пшеница 3 кл.                                    [РАССЧИТАТЬ]│   │ │
│ │  │ ПРОДАЁМ                                              кнопка    │   │ │
│ │  │                                                                  │   │ │
│ │  │ 16,500 ₽/т  •  с НДС  •  Краснодарский край                     │   │ │
│ │  │ 500 т  •  Краснодар                                             │   │ │
│ │  │                                                                  │   │ │
│ │  │ [Зерновые] [Приоритет: высокий]  2 часа назад                   │   │ │
│ │  └─────────────────────────────────────────────────────────────────┘   │ │
│ │                                                                         │ │
│ │  ┌─────────────────────────────────────────────────────────────────┐   │ │
│ │  │ 🟡 Подсолнечник                                     [РАССЧИТАТЬ]│   │ │
│ │  │ ПРОДАЁМ                                              кнопка    │   │ │
│ │  │                                                                  │   │ │
│ │  │ 39,000 ₽/т  •  без НДС  •  Ростовская обл.                      │   │ │
│ │  │ 200 т  •  Ростов-на-Дону                                        │   │ │
│ │  │                                                                  │   │ │
│ │  │ [Масличные] [Приоритет: средний]  5 часов назад                 │   │ │
│ │  └─────────────────────────────────────────────────────────────────┘   │ │
│ │                                                                         │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│ PAGINATION / LOAD MORE (48px)                                               │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │                    [Загрузить ещё 20]  или  ← 1 2 3 →                  │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 4.2 Tab Bar (переключатель стаканов)

**[Tab Bar Container]** — `position: sticky, top: 0` — `width: 100%, height: 40px, background: #1A2E26, border-bottom: 1px solid #2D4A3E, z-index: 10` — Залипает при скролле

**[Tab Group]** — `display: flex, height: 100%` — Горизонтальное расположение

**[Tab - Active]** — `flex: 1, height: 100%, padding: 0 16px, background: transparent, border-bottom: 2px solid #C9A227` — Активный таб

**[Tab Content]** — `display: flex, align-items: center, gap: 8px` — Контент таба

**[Tab Title]** — `font: 14px/600, color: #FFFFFF` — "НАШИ ПРЕДЛОЖЕНИЯ"

**[Tab Count]** — `display: inline-flex, align-items: center, justify-content: center, min-width: 20px, height: 20px, padding: 0 6px, border-radius: 10px, background: #2D5A4A, font: 11px/600` — "12" — Количество элементов

**[Tab - Inactive]** — `flex: 1, height: 100%, padding: 0 16px, background: transparent, border-bottom: 2px solid transparent` — Неактивный таб

**[Tab Title - Inactive]** — `font: 14px/400, color: #8BA89C` — При наведении: color: #FFFFFF

---

### 4.3 Toolbar (панель инструментов)

**[Toolbar Container]** — `width: 100%, height: 48px, padding: 8px 16px, display: flex, align-items: center, gap: 12px` — Панель инструментов

**[Search Input]** — `flex: 1, max-width: 280px, height: 32px, padding: 0 12px 0 32px, border-radius: 6px, border: 1px solid #2D4A3E, background: #0F1F1A` — Поле поиска с иконкой

**[Search Icon]** — `position: absolute, left: 10px` — "🔍"

**[Search Placeholder]** — `font: 13px/400, color: #8BA89C` — "Поиск по культуре, региону..."

**[Filters Button]** — `height: 32px, padding: 0 12px, border-radius: 6px, border: 1px solid #2D4A3E, background: transparent` — "Фильтры ▼"

**[Active Filter Badge]** — `display: inline-flex, margin-left: 6px, width: 18px, height: 18px, border-radius: 9px, background: #C9A227, font: 11px/600, color: #0F1F1A` — "3" — Количество активных фильтров

**[Sort Dropdown]** — `height: 32px, padding: 0 12px, border-radius: 6px, border: 1px solid #2D4A3E, background: transparent` — "Цена ↓"

**[View Toggle]** — `display: flex, gap: 4px` — Переключатель вида

**[View Button - Active]** — `width: 32px, height: 32px, border-radius: 6px, background: #2D5A4A` — "📋" — Список

**[View Button - Inactive]** — `width: 32px, height: 32px, border-radius: 6px, background: transparent, border: 1px solid #2D4A3E` — "📊" — Таблица

---

### 4.4 Фильтры (Filter Panel)

```
┌─────────────────────────────────────────────────────────────────┐
│ FILTER PANEL (expanded)                                         │
├─────────────────────────────────────────────────────────────────┤
│ КАТЕГОРИИ:  [Все] [Зерновые] [Масличные] [Бобовые] [Другое]    │
│                                                                 │
│ СТАТУС:     [🟢 Активные] [🟡 Средние] [🔴 Низкие]             │
│                                                                 │
│ РЕГИОН:     [Все регионы ▼]                                     │
│                                                                 │
│ ЦЕНА:       от [______] до [______] ₽/т                         │
│                                                                 │
│ ОБЪЁМ:      от [______] до [______] т                           │
│                                                                 │
│ ДАТА:       [За сегодня] [За неделю] [За месяц] [Все ▼]        │
│                                                                 │
│           [Сбросить]          [Применить 12]                    │
└─────────────────────────────────────────────────────────────────┘
```

**[Filter Panel]** — `width: 100%, padding: 16px, background: #1A2E26, border-bottom: 1px solid #2D4A3E` — Панель фильтров

**[Filter Section]** — `width: 100%, margin-bottom: 16px` — Секция фильтра

**[Filter Label]** — `font: 11px/600, color: #8BA89C, text-transform: uppercase, letter-spacing: 0.5px, margin-bottom: 8px` — Название секции

**[Filter Chips]** — `display: flex, flex-wrap: wrap, gap: 8px` — Чипы фильтров

**[Chip - Active]** — `height: 28px, padding: 0 12px, border-radius: 14px, background: #2D5A4A, border: 1px solid #4CAF50, font: 12px/500, color: #FFFFFF` — Активный чип

**[Chip - Inactive]** — `height: 28px, padding: 0 12px, border-radius: 14px, background: transparent, border: 1px solid #2D4A3E, font: 12px/400, color: #8BA89C` — Неактивный чип

**[Status Indicator]** — `display: inline-block, width: 8px, height: 8px, border-radius: 4px, margin-right: 6px` — Цветной индикатор

**[Filter Actions]** — `display: flex, justify-content: space-between, margin-top: 16px, padding-top: 16px, border-top: 1px solid #2D4A3E` — Действия

**[Reset Button]** — `height: 36px, padding: 0 16px, border-radius: 6px, background: transparent, border: 1px solid #2D4A3E, font: 13px/500` — "Сбросить"

**[Apply Button]** — `height: 36px, padding: 0 16px, border-radius: 6px, background: #2D5A4A, font: 13px/600` — "Применить 12"

---

### 4.5 Карточка предложения (Offer Card)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ OFFER CARD — List View                                                      │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │                                                                         │ │
│ │  ┌────┐  ┌─────────────────────────────────────────────────────────┐   │ │
│ │  │ 🟢 │  │ Пшеница 3 кл.                              [РАССЧИТАТЬ]│   │ │
│ │  │    │  │                                          [кнопка 80×32]│   │ │
│ │  └────┘  ├─────────────────────────────────────────────────────────┤   │ │
│ │          │ ПРОДАЁМ  •  16,500 ₽/т  •  с НДС                       │   │ │
│ │          ├─────────────────────────────────────────────────────────┤   │ │
│ │          │ 📍 Краснодарский край  •  🏭 500 т  •  📌 Краснодар    │   │ │
│ │          ├─────────────────────────────────────────────────────────┤   │ │
│ │          │ [Зерновые] [Высокий приоритет]              2 часа назад│   │ │
│ │          └─────────────────────────────────────────────────────────┘   │ │
│ │                                                                         │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘

Card dimensions: width: 100%, padding: 16px, border-radius: 8px, background: #1A2E26, border: 1px solid #2D4A3E
Hover: border-color: #4CAF50, background: #1E3A2F
```

**[Card Container]** — `width: 100%, margin-bottom: 12px, padding: 16px, border-radius: 8px, background: #1A2E26, border: 1px solid #2D4A3E, cursor: pointer, transition: all 0.2s ease` — Карточка

**[Card Hover]** — `border-color: #4CAF50, background: #1E3A2F, box-shadow: 0 4px 12px rgba(0,0,0,0.2)` — Эффект наведения

---

#### Внутренняя структура карточки

**[Card Header]** — `display: flex, justify-content: space-between, align-items: flex-start, margin-bottom: 12px` — Заголовок

**[Status Indicator]** — `width: 12px, height: 12px, border-radius: 6px, margin-top: 4px, margin-right: 12px` — Цветной индикатор

**[Status Colors]**:
- 🟢 Активный: `#4CAF50` — Высокий приоритет, свежие предложения
- 🟡 Средний: `#FFC107` — Средний приоритет
- 🔴 Низкий: `#F44336` — Низкий приоритет, устаревшие

**[Product Title]** — `flex: 1, font: 16px/600, color: #FFFFFF` — "Пшеница 3 кл."

**[Calculate Button]** — `width: 80px, height: 32px, border-radius: 6px, background: #2D5A4A, font: 12px/600` — "РАССЧИТАТЬ" — Кнопка быстрого расчёта

---

**[Card Type Row]** — `display: flex, align-items: center, gap: 12px, margin-bottom: 8px` — Тип сделки

**[Type Badge]** — `height: 20px, padding: 0 8px, border-radius: 4px, background: #2D5A4A, font: 11px/600, text-transform: uppercase, letter-spacing: 0.5px` — "ПРОДАЁМ" или "ПОКУПАЕМ"

**[Price]** — `font: 18px/600 tabular-nums, color: #C9A227` — "16,500 ₽/т"

**[VAT Badge]** — `height: 18px, padding: 0 6px, border-radius: 4px, background: #1E3A2F, border: 1px solid #2D4A3E, font: 10px/500` — "с НДС" или "без НДС"

---

**[Card Details Row]** — `display: flex, align-items: center, gap: 16px, flex-wrap: wrap, margin-bottom: 12px` — Детали

**[Detail Item]** — `display: flex, align-items: center, gap: 6px` — Элемент детали

**[Detail Icon]** — `font-size: 14px, color: #8BA89C` — Иконка

**[Detail Text]** — `font: 13px/400, color: #8BA89C` — Текст

---

**[Card Footer]** — `display: flex, justify-content: space-between, align-items: center, padding-top: 12px, border-top: 1px solid #2D4A3E` — Футер

**[Category Tags]** — `display: flex, gap: 8px` — Теги

**[Category Tag]** — `height: 22px, padding: 0 8px, border-radius: 4px, background: #0F1F1A, font: 11px/500, color: #8BA89C` — "Зерновые"

**[Priority Tag - High]** — `height: 22px, padding: 0 8px, border-radius: 4px, background: rgba(76, 175, 80, 0.2), border: 1px solid #4CAF50, font: 11px/500, color: #4CAF50` — "Высокий приоритет"

**[Timestamp]** — `font: 11px/400, color: #5A7A6E` — "2 часа назад"

---

### 4.6 Карточка запроса (Request Card)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ REQUEST CARD — List View                                                    │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │                                                                         │ │
│ │  ┌────┐  ┌─────────────────────────────────────────────────────────┐   │ │
│ │  │ 🟢 │  │ Пшеница 4 кл.                              [РАССЧИТАТЬ]│   │ │
│ │  │    │  │                                          [кнопка 80×32]│   │ │
│ │  └────┘  ├─────────────────────────────────────────────────────────┤   │ │
│ │          │ ПОКУПАЕМ  •  14,200 ₽/т  •  с НДС                      │   │ │
│ │          ├─────────────────────────────────────────────────────────┤   │ │
│ │          │ 📍 Воронежская обл.  •  🏭 500 т  •  📌 Воронеж, элев.  │   │ │
│ │          ├─────────────────────────────────────────────────────────┤   │ │
│ │          │ Качество: клейк. от 23, влаж. до 14%                    │   │ │
│ │          ├─────────────────────────────────────────────────────────┤   │ │
│ │          │ [Зерновые] [Высокий приоритет]              3 часа назад│   │ │
│ │          └─────────────────────────────────────────────────────────┘   │ │
│ │                                                                         │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

**[Quality Row]** — `width: 100%, margin-bottom: 12px, padding: 8px 12px, background: #0F1F1A, border-radius: 4px` — Строка качества

**[Quality Label]** — `font: 11px/500, color: #8BA89C` — "Качество:"

**[Quality Value]** — `font: 12px/400, color: #FFFFFF` — "клейк. от 23, влаж. до 14%"

---

### 4.7 Табличный вид (Table View)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ TABLE VIEW                                                                  │
│ ┌─────────────────────────────────────────────────────────────────────────┐ │
│ │  Статус │ Культура      │ Цена      │ Объём │ Регион        │ Действия │ │
│ ├─────────┼───────────────┼───────────┼───────┼───────────────┼──────────┤ │
│ │   🟢    │ Пшеница 3 кл. │ 16,500 ₽/т│ 500 т │ Краснодар     │ [Расч]   │ │
│ │   🟡    │ Подсолнечник  │ 39,000 ₽/т│ 200 т │ Ростов        │ [Расч]   │ │
│ │   🟢    │ Кукуруза      │ 14,200 ₽/т│ 1000 т│ Ставрополь    │ [Расч]   │ │
│ │   🔴    │ Ячмень корм.  │ 12,800 ₽/т│ 300 т │ Воронеж       │ [Расч]   │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘

Row height: 48px
Hover: background: #1E3A2F
```

**[Table Container]** — `width: 100%, overflow-x: auto` — Таблица с горизонтальным скроллом

**[Table Header]** — `height: 40px, background: #1A2E26, border-bottom: 1px solid #2D4A3E` — Заголовок таблицы

**[Header Cell]** — `padding: 0 12px, font: 11px/600, color: #8BA89C, text-transform: uppercase, letter-spacing: 0.5px, text-align: left` — Ячейка заголовка

**[Table Row]** — `height: 48px, border-bottom: 1px solid #2D4A3E, cursor: pointer, transition: background 0.15s ease` — Строка

**[Table Row Hover]** — `background: #1E3A2F` — Эффект наведения

**[Table Cell]** — `padding: 0 12px, font: 13px/400, color: #FFFFFF` — Ячейка

**[Price Cell]** — `font: 14px/600 tabular-nums, color: #C9A227` — Ячейка цены

---

### 4.8 Пагинация / Загрузка

**[Load More Container]** — `width: 100%, padding: 16px, display: flex, justify-content: center` — Контейнер

**[Load More Button]** — `height: 40px, padding: 0 24px, border-radius: 8px, background: #2D5A4A, font: 14px/500` — "Загрузить ещё 20"

**[Loading State]** — `opacity: 0.7, pointer-events: none` — Состояние загрузки

**[Spinner]** — `width: 16px, height: 16px, margin-right: 8px` — Спиннер

---

## 5. USER FLOWS

### 5.1 Сценарий: Расчёт сделки на основе предложения

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ FLOW: Calculate Deal from Offer                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. USER на главной странице                                                │
│     ↓                                                                       │
│  2. Видит список предложений в правом стакане                              │
│     ↓                                                                       │
│  3. Наводит на карточку предложения → hover эффект                         │
│     ↓                                                                       │
│  4. Кликает [РАССЧИТАТЬ] на карточке                                        │
│     ↓                                                                       │
│  5. СИСТЕМА:                                                                │
│     • Копирует данные предложения в калькулятор                            │
│     • Прокручивает калькулятор вверх (mobile)                              │
│     • Подсвечивает заполненные поля (2s animation)                         │
│     ↓                                                                       │
│  6. USER видит заполненный калькулятор:                                     │
│     • Цена продавца: 16,500 ₽/т                                            │
│     • Объём: 500 т                                                         │
│     • Регион: Краснодарский край                                           │
│     ↓                                                                       │
│  7. USER вводит цену покупателя: 17,800 ₽/т                                │
│     ↓                                                                       │
│  8. СИСТЕМА: авто-расчёт всех показателей                                  │
│     • Результаты мгновенно отображаются в Results Bar                      │
│     ↓                                                                       │
│  9. USER уточняет логистику:                                                │
│     • Вводит точки погрузки/выгрузки                                       │
│     • Расстояние авто-рассчитывается                                       │
│     ↓                                                                       │
│  10. USER добавляет финансирование:                                         │
│      • Постоплата: 14 дней                                                 │
│      • Ставка: 18% годовых                                                 │
│      ↓                                                                      │
│  11. СИСТЕМА: финальный расчёт с учётом всех параметров                    │
│      ↓                                                                      │
│  12. USER видит итоговые результаты:                                        │
│      • Маржа/т: +1,250.50 ₽/т                                              │
│      • Общая маржа: +625,250 ₽                                             │
│      • Маржа %: 8.52%                                                      │
│      ↓                                                                      │
│  13. USER кликает [Отправить расчёт себе]                                  │
│      ↓                                                                      │
│  14. СИСТЕМА: отправляет email с детальным расчётом                        │
│      ↓                                                                      │
│  15. USER получает уведомление: "Расчёт отправлен на email"                │
│                                                                             │
│  ─────────────────────────────────────────────────────────────────────────  │
│  ALTERNATIVE PATH: Быстрый расчёт без логистики                             │
│  ─────────────────────────────────────────────────────────────────────────  │
│  На шаге 7: USER сразу видит базовую маржу без логистики                    │
│  → Может принять решение о дальнейшем уточнении                            │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 5.2 Сценарий: Создание нового предложения

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ FLOW: Create New Offer                                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. USER кликает [+ Новое предложение] в правом верхнем углу               │
│     ↓                                                                       │
│  2. Открывается MODAL / DRAWER с формой создания                           │
│     ↓                                                                       │
│  3. USER заполняет обязательные поля:                                       │
│     • Тип: Предложение / Запрос                                            │
│     • Культура: [Выпадающий список]                                        │
│     • Класс/сорт: [В зависимости от культуры]                              │
│     • Цена: ______ ₽/т                                                     │
│     • НДС: [с НДС] [без НДС]                                               │
│     • Объём: ______ т                                                      │
│     • Регион: [Выпадающий список]                                          │
│     • Локация: [Текст]                                                     │
│     ↓                                                                       │
│  4. USER заполняет опциональные поля:                                       │
│     • Качественные показатели (для запросов)                               │
│     • Приоритет: [Высокий] [Средний] [Низкий]                              │
│     • Комментарий: [Текст]                                                 │
│     • Действует до: [Дата]                                                 │
│     ↓                                                                       │
│  5. USER кликает [Предпросмотр]                                             │
│     ↓                                                                       │
│  6. СИСТЕМА показывает превью карточки                                      │
│     ↓                                                                       │
│  7. USER кликает [Опубликовать]                                             │
│     ↓                                                                       │
│  8. СИСТЕМА:                                                                │
│     • Валидирует данные                                                    │
│     • Сохраняет предложение                                                │
│     • Добавляет в стакан                                                   │
│     • Отправляет уведомление команде                                       │
│     ↓                                                                       │
│  9. USER видит своё предложение в стакане с индикатором "🟢 Новое"         │
│     ↓                                                                       │
│  10. USER может [Редактировать] или [Снять с публикации]                   │
│                                                                             │
│  ─────────────────────────────────────────────────────────────────────────  │
│  VALIDATION RULES:                                                          │
│  ─────────────────────────────────────────────────────────────────────────  │
│  • Цена: число > 0                                                          │
│  • Объём: число > 0, целое                                                  │
│  • Культура: обязательное поле                                              │
│  • Регион: обязательное поле                                                │
│  • Действует до: не раньше сегодня                                          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 5.3 Сценарий: Поиск и фильтрация предложений

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ FLOW: Search and Filter Offers                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  1. USER на странице с активным стаканом предложений                        │
│     ↓                                                                       │
│  2. USER кликает в поле поиска                                              │
│     ↓                                                                       │
│  3. СИСТЕМА: показывает подсказки и недавние поиски                        │
│     ↓                                                                       │
│  4. USER вводит: "пшеница краснодар"                                        │
│     ↓                                                                       │
│  5. СИСТЕМА:                                                                │
│     • Фильтрует в реальном времени (debounce 300ms)                        │
│     • Подсвечивает совпадения                                              │
│     • Показывает количество результатов: "Найдено: 5"                      │
│     ↓                                                                       │
│  6. USER кликает [Фильтры]                                                  │
│     ↓                                                                       │
│  7. Открывается панель фильтров                                             │
│     ↓                                                                       │
│  8. USER выбирает:                                                          │
│     • Категория: [Зерновые]                                                │
│     • Статус: [🟢 Активные]                                                │
│     • Цена: от 15,000 до 20,000 ₽/т                                        │
│     • Объём: от 500 т                                                      │
│     ↓                                                                       │
│  9. USER кликает [Применить 4]                                              │
│     ↓                                                                       │
│  10. СИСТЕМА:                                                               │
│      • Комбинирует поиск + фильтры                                         │
│      • Обновляет URL с параметрами фильтрации                              │
│      • Сохраняет фильтры в localStorage                                    │
│      ↓                                                                      │
│  11. USER видит отфильтрованный список: "Найдено: 2"                       │
│      ↓                                                                      │
│  12. USER кликает [Сохранить фильтр]                                        │
│      ↓                                                                      │
│  13. СИСТЕМА: сохраняет фильтр как "Мои пшеницы"                           │
│      ↓                                                                      │
│  14. USER может быстро применить сохранённый фильтр из списка              │
│                                                                             │
│  ─────────────────────────────────────────────────────────────────────────  │
│  SHORTCUTS:                                                                 │
│  ─────────────────────────────────────────────────────────────────────────  │
│  • Ctrl/Cmd + K: фокус на поиск                                             │
│  • Esc: сбросить поиск и фильтры                                            │
│  • Enter: применить фильтры                                                 │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. ПРИОРИТЕТЫ КОНТЕНТА

### 6.1 Видимость по умолчанию (Always Visible)

| Элемент | Desktop | Tablet | Mobile | Приоритет |
|---------|---------|--------|--------|-----------|
| Header | ✅ | ✅ | ✅ | Критический |
| Deal Mode Toggle | ✅ | ✅ | ✅ | Критический |
| Price Inputs | ✅ | ✅ | ✅ | Критический |
| Volume Input | ✅ | ✅ | ✅ | Критический |
| Results Bar (сжатый) | ✅ | ✅ | ✅ | Критический |
| Tab Bar (стаканы) | ✅ | ✅ | ✅ (bottom) | Критический |
| Offer Cards (основные поля) | ✅ | ✅ | ✅ | Критический |
| Calculate Button | ✅ | ✅ | ✅ | Критический |

### 6.2 По ховеру / фокусу (Hover/Focus)

| Элемент | Desktop | Tablet | Mobile | Триггер |
|---------|---------|--------|--------|---------|
| Card hover effect | ✅ | ✅ | ❌ | Hover |
| Quick actions on card | ✅ | ❌ | ❌ | Hover |
| Input hints | ✅ | ✅ | ✅ | Focus |
| Formula tooltips | ✅ | ✅ | ✅ | Hover |
| Copy value button | ✅ | ❌ | ❌ | Hover |
| Full card details | ✅ | ❌ | ❌ | Hover |

### 6.3 По клику / тапу (Click/Tap)

| Элемент | Desktop | Tablet | Mobile | Триггер |
|---------|---------|--------|--------|---------|
| Expand section | ✅ | ✅ | ✅ | Click |
| Filter panel | ✅ | ✅ | ✅ (sheet) | Click |
| Card details modal | ❌ | ✅ | ✅ (sheet) | Click |
| Results details | ❌ | ❌ | ✅ | Click |
| Edit offer | ✅ | ✅ | ✅ | Click |
| Delete offer | ✅ | ✅ | ✅ (menu) | Click |
| Share calculation | ✅ | ✅ | ✅ | Click |

### 6.4 Скрыто в деталях (Hidden/Advanced)

| Элемент | Desktop | Tablet | Mobile | Доступ |
|---------|---------|--------|--------|--------|
| Tax mode selector | ✅ (collapsed) | ✅ (collapsed) | ✅ (collapsed) | Expand |
| Full logistics | ✅ (collapsed) | ✅ (collapsed) | ✅ (collapsed) | Expand |
| Finance details | ✅ (collapsed) | ✅ (collapsed) | ✅ (collapsed) | Expand |
| Detailed results table | ❌ | ❌ | ✅ (expand) | Click |
| Calculation history | ✅ (modal) | ✅ (modal) | ✅ (screen) | Menu |
| Export options | ✅ (dropdown) | ✅ (dropdown) | ✅ (menu) | Click |
| API integration | ✅ (settings) | ❌ | ❌ | Settings |

---

## 7. АДАПТИВНОЕ ПОВЕДЕНИЕ

### 7.1 Breakpoints

```
Desktop Large:  1920px+  → max-width container, side margins
Desktop:        1440px+  → two-column layout, full features
Desktop Small:  1280px+  → two-column, compact spacing
Tablet:         768px+   → single column, tab navigation
Mobile Large:   480px+   → mobile optimized, bottom nav
Mobile:         <480px   → minimal UI, maximum content
```

### 7.2 Переключение между стаканами

| Устройство | Метод | Анимация |
|------------|-------|----------|
| Desktop | Tab click | Fade 200ms |
| Tablet | Tab click | Slide 300ms |
| Mobile | Bottom nav + Swipe | Slide 250ms |

### 7.3 Поведение калькулятора

| Устройство | Расположение | Скролл | Состояние |
|------------|--------------|--------|-----------|
| Desktop | Fixed left | Vertical | Always visible |
| Tablet | Full width | Vertical | Tab: Calculator |
| Mobile | Full screen | Vertical | Tab: Calculator |

### 7.4 Поведение Results Bar

| Устройство | Вид | Детали | Состояние |
|------------|-----|--------|-----------|
| Desktop | Fixed bottom | Inline | Always visible |
| Tablet | Fixed bottom | Inline | Calculator tab only |
| Mobile | Fixed bottom | Expandable | Calculator tab only |

---

## 8. ИНТЕРАКТИВНЫЕ СОСТОЯНИЯ

### 8.1 Состояния элементов

```
DEFAULT:    border: 1px solid #2D4A3E, background: #0F1F1A
HOVER:      border-color: #4CAF50, background: #1E3A2F
FOCUS:      border-color: #C9A227, box-shadow: 0 0 0 2px rgba(201, 162, 39, 0.2)
ACTIVE:     background: #2D5A4A, border-color: #4CAF50
DISABLED:   opacity: 0.5, cursor: not-allowed
ERROR:      border-color: #F44336, background: rgba(244, 67, 54, 0.1)
SUCCESS:    border-color: #4CAF50, background: rgba(76, 175, 80, 0.1)
LOADING:    opacity: 0.7, pointer-events: none
```

### 8.2 Анимации

```
Transition default: all 0.2s ease
Transition fast:    all 0.15s ease
Transition slow:    all 0.3s ease

Fade in:            opacity 0 → 1, 200ms
Slide up:           transform translateY(10px) → 0, 250ms
Scale in:           transform scale(0.95) → 1, 200ms
Spinner:            rotate 360deg, 1s linear infinite
```

---

## 9. ДОСТУПНОСТЬ (Accessibility)

### 9.1 Keyboard Navigation

```
Tab:           Переход между интерактивными элементами
Shift + Tab:   Обратный переход
Enter:         Активация кнопки/ссылки
Space:         Активация чекбокса/кнопки
Escape:        Закрытие модалов/панелей
Arrow keys:    Навигация в выпадающих списках
Home/End:      Переход в начало/конец списка
Ctrl/Cmd + K:  Фокус на поиск
```

### 9.2 ARIA Labels

```
role="button"      — Кликабельные элементы
role="tab"         — Табы
role="tabpanel"    — Панели табов
role="dialog"      — Модальные окна
aria-expanded      — Раскрывающиеся секции
aria-selected      — Выбранные табы/опции
aria-label         — Описание для скринридеров
aria-describedby   — Связь с подсказками
```

### 9.3 Контрастность

```
Текст на фоне:     минимум 4.5:1 (WCAG AA)
Крупный текст:     минимум 3:1
Интерактивные:     минимум 3:1
Фокус-индикатор:   минимум 3:1
```

---

## 10. ТЕХНИЧЕСКИЕ СПЕЦИФИКАЦИИ

### 10.1 CSS Variables

```css
:root {
  /* Colors */
  --color-primary: #1E3A2F;
  --color-secondary: #2D5A4A;
  --color-accent: #C9A227;
  --color-bg: #0F1F1A;
  --color-surface: #1A2E26;
  --color-border: #2D4A3E;
  --color-text: #FFFFFF;
  --color-text-secondary: #8BA89C;
  --color-success: #4CAF50;
  --color-warning: #FFC107;
  --color-danger: #F44336;
  
  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  
  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.2);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.3);
  
  /* Transitions */
  --transition-fast: 0.15s ease;
  --transition-normal: 0.2s ease;
  --transition-slow: 0.3s ease;
}
```

### 10.2 Z-Index Scale

```
z-index: 1    — Card hover effects
z-index: 10   — Sticky headers
z-index: 50   — Dropdowns, tooltips
z-index: 90   — Results bar
z-index: 100  — Header
z-index: 200  — Modals
z-index: 300  — Toast notifications
z-index: 400  — Loading overlays
```

---

## 11. МОБИЛЬНЫЕ ОПТИМИЗАЦИИ

### 11.1 Touch Targets

```
Minimum touch target: 44×44px
Recommended: 48×48px
Spacing between: 8px minimum
```

### 11.2 Bottom Sheet (Mobile)

```
┌─────────────────────────────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │  ← Handle (drag to close)
├─────────────────────────────────────────┤
│                                         │
│  [Content: filters, details, forms]    │
│                                         │
│                                         │
│                                         │
│                                         │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │      [Закрыть] или [Готово]    │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘

Height: 70% of viewport (default)
Max-height: 90% of viewport
Backdrop: rgba(0,0,0,0.5)
Animation: slide up 300ms
Close: drag down, tap backdrop, or button
```

### 11.3 Swipe Gestures

```
Swipe left/right:  Switch between tabs
Swipe down:        Close bottom sheet/modal
Pull to refresh:   Reload order book
Long press:        Show context menu
```

---

## 12. СОСТОЯНИЯ ЗАГРУЗКИ И ОШИБОК

### 12.1 Loading States

```
Skeleton:  Animated placeholder blocks
Spinner:   Centered, 32px, brand color
Progress:  Linear bar for long operations
Shimmer:   Gradient animation on cards
```

### 12.2 Error States

```
Input error:    Red border, error message below
Form error:     Alert banner at top
Network error:  Toast notification, retry button
Empty state:    Illustration + CTA button
```

### 12.3 Empty States

```
No offers:      "Нет активных предложений" + [Создать]
No results:     "Ничего не найдено" + [Сбросить фильтры]
No connection:  "Нет подключения" + [Повторить]
```

---

## Приложение A: Размеры и отступы

### A.1 Component Sizes

| Component | Width | Height | Padding |
|-----------|-------|--------|---------|
| Button (sm) | auto | 28px | 0 12px |
| Button (md) | auto | 32px | 0 16px |
| Button (lg) | auto | 40px | 0 24px |
| Input | 100% | 40px | 0 12px |
| Card | 100% | auto | 16px |
| Chip | auto | 28px | 0 12px |
| Tab | auto | 40px | 0 16px |
| Icon button | 32px | 32px | 0 |

### A.2 Spacing Scale

```
4px   — xs:  Icon gaps, tight spacing
8px   — sm:  Related elements
12px  — md-sm: Compact groups
16px  — md:  Standard padding
20px  — md-lg: Section gaps
24px  — lg:  Panel gaps
32px  — xl:  Large sections
48px  — 2xl: Major separations
```

---

**Document Version:** 2.0  
**Last Updated:** 2025  
**Author:** UX/UI Architecture Team
