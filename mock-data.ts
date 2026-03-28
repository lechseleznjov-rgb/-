// ============================================
// AGRO VELES — MOCK DATA
// Мок-данные для разработки и тестирования
// ============================================

import { Order, OrderType, OrderStatus, CropType } from './types';

// --------------------------------------------
// ORDERS (Предложения)
// --------------------------------------------

export const mockOffers: Order[] = [
  {
    id: '1',
    type: OrderType.OFFER,
    status: OrderStatus.ACTIVE,
    crop: CropType.WHEAT,
    cropName: 'Пшеница 3 кл.',
    quality: '3 класс',
    volume: 500,
    price: 16500,
    priceWithVAT: true,
    region: 'Краснодарский край',
    city: 'Краснодар',
    basis: 'FCA',
    deliveryWindow: 'Апрель 2026',
    paymentTerms: 'Постоплата 14 дней',
    logistics: 'Самовывоз',
    author: 'Иван Петров',
    company: 'АгроПром',
    createdAt: '2026-03-25T10:00:00Z',
    updatedAt: '2026-03-25T10:00:00Z',
    priority: 'high',
    comments: 'Готовы к переговорам',
  },
  {
    id: '2',
    type: OrderType.OFFER,
    status: OrderStatus.ACTIVE,
    crop: CropType.SUNFLOWER,
    cropName: 'Подсолнечник',
    quality: 'Кондитерский',
    volume: 200,
    price: 39000,
    priceWithVAT: false,
    region: 'Ростовская обл.',
    city: 'Ростов-на-Дону',
    basis: 'CPT',
    deliveryWindow: 'Март-Апрель 2026',
    paymentTerms: 'Предоплата',
    logistics: 'Доставка включена',
    author: 'Сергей Иванов',
    company: 'ЮгАгро',
    createdAt: '2026-03-24T14:30:00Z',
    updatedAt: '2026-03-24T14:30:00Z',
    priority: 'medium',
    comments: '',
  },
  {
    id: '3',
    type: OrderType.OFFER,
    status: OrderStatus.ACTIVE,
    crop: CropType.CORN,
    cropName: 'Кукуруза',
    quality: 'Кормовая',
    volume: 1000,
    price: 14200,
    priceWithVAT: true,
    region: 'Ставропольский край',
    city: 'Ставрополь',
    basis: 'EXW',
    deliveryWindow: 'Май 2026',
    paymentTerms: '50/50',
    logistics: 'Самовывоз',
    author: 'Алексей Сидоров',
    company: 'СтавропольЗерно',
    createdAt: '2026-03-23T09:15:00Z',
    updatedAt: '2026-03-23T09:15:00Z',
    priority: 'low',
    comments: 'Крупный объём, скидки',
  },
  {
    id: '4',
    type: OrderType.OFFER,
    status: OrderStatus.PENDING,
    crop: CropType.BARLEY,
    cropName: 'Ячмень кормовой',
    quality: 'Кормовой',
    volume: 300,
    price: 12800,
    priceWithVAT: false,
    region: 'Воронежская обл.',
    city: 'Воронеж',
    basis: 'FCA',
    deliveryWindow: 'Апрель 2026',
    paymentTerms: 'Постоплата 30 дней',
    logistics: 'Обсуждается',
    author: 'Михаил Козлов',
    company: 'ЦентрЗерно',
    createdAt: '2026-03-22T16:45:00Z',
    updatedAt: '2026-03-22T16:45:00Z',
    priority: 'high',
    comments: 'Срочно',
  },
  {
    id: '5',
    type: OrderType.OFFER,
    status: OrderStatus.ACTIVE,
    crop: CropType.SOYBEAN,
    cropName: 'Соя',
    quality: 'ГМО',
    volume: 150,
    price: 42500,
    priceWithVAT: true,
    region: 'Белгородская обл.',
    city: 'Белгород',
    basis: 'CIF',
    deliveryWindow: 'Июнь 2026',
    paymentTerms: 'Аккредитив',
    logistics: 'Доставка включена',
    author: 'Дмитрий Новиков',
    company: 'БелАгро',
    createdAt: '2026-03-21T11:20:00Z',
    updatedAt: '2026-03-21T11:20:00Z',
    priority: 'medium',
    comments: '',
  },
  {
    id: '6',
    type: OrderType.OFFER,
    status: OrderStatus.ACTIVE,
    crop: CropType.RAPESEED,
    cropName: 'Рапс',
    quality: '1 класс',
    volume: 400,
    price: 36000,
    priceWithVAT: true,
    region: 'Липецкая обл.',
    city: 'Липецк',
    basis: 'FCA',
    deliveryWindow: 'Июль 2026',
    paymentTerms: 'Предоплата',
    logistics: 'Самовывоз',
    author: 'Андрей Морозов',
    company: 'ЛипецкАгро',
    createdAt: '2026-03-20T08:00:00Z',
    updatedAt: '2026-03-20T08:00:00Z',
    priority: 'low',
    comments: 'Отличное качество',
  },
];

// --------------------------------------------
// REQUESTS (Запросы)
// --------------------------------------------

export const mockRequests: Order[] = [
  {
    id: '101',
    type: OrderType.REQUEST,
    status: OrderStatus.ACTIVE,
    crop: CropType.WHEAT,
    cropName: 'Пшеница 4 кл.',
    quality: '4 класс',
    volume: 800,
    price: 15200,
    priceWithVAT: true,
    region: 'Тамбовская обл.',
    city: 'Тамбов',
    basis: 'CPT',
    deliveryWindow: 'Апрель-Май 2026',
    paymentTerms: 'Постоплата 21 день',
    logistics: 'Нужна доставка',
    author: 'Олег Волков',
    company: 'ТамбовХлеб',
    createdAt: '2026-03-26T09:00:00Z',
    updatedAt: '2026-03-26T09:00:00Z',
    priority: 'high',
    comments: 'Регулярные закупки',
  },
  {
    id: '102',
    type: OrderType.REQUEST,
    status: OrderStatus.ACTIVE,
    crop: CropType.CORN,
    cropName: 'Кукуруза',
    quality: 'Кормовая',
    volume: 500,
    price: 13800,
    priceWithVAT: false,
    region: 'Пензенская обл.',
    city: 'Пенза',
    basis: 'FCA',
    deliveryWindow: 'Май 2026',
    paymentTerms: '50/50',
    logistics: 'Самовывоз',
    author: 'Николай Лебедев',
    company: 'ПензаАгро',
    createdAt: '2026-03-25T14:00:00Z',
    updatedAt: '2026-03-25T14:00:00Z',
    priority: 'medium',
    comments: '',
  },
  {
    id: '103',
    type: OrderType.REQUEST,
    status: OrderStatus.PENDING,
    crop: CropType.SUNFLOWER,
    cropName: 'Подсолнечник',
    quality: 'Масличный',
    volume: 300,
    price: 37500,
    priceWithVAT: true,
    region: 'Саратовская обл.',
    city: 'Саратов',
    basis: 'EXW',
    deliveryWindow: 'Июнь 2026',
    paymentTerms: 'Предоплата',
    logistics: 'Обсуждается',
    author: 'Виктор Соколов',
    company: 'СаратовМасло',
    createdAt: '2026-03-24T10:30:00Z',
    updatedAt: '2026-03-24T10:30:00Z',
    priority: 'low',
    comments: 'Рассмотрим предложения',
  },
  {
    id: '104',
    type: OrderType.REQUEST,
    status: OrderStatus.ACTIVE,
    crop: CropType.SOYBEAN,
    cropName: 'Соя',
    quality: 'Без ГМО',
    volume: 200,
    price: 45000,
    priceWithVAT: false,
    region: 'Курская обл.',
    city: 'Курск',
    basis: 'CPT',
    deliveryWindow: 'Апрель 2026',
    paymentTerms: 'Аккредитив',
    logistics: 'Доставка',
    author: 'Павел Попов',
    company: 'КурскПродукт',
    createdAt: '2026-03-23T16:00:00Z',
    updatedAt: '2026-03-23T16:00:00Z',
    priority: 'high',
    comments: 'Только без ГМО',
  },
];

// --------------------------------------------
// CROP OPTIONS (для селектов)
// --------------------------------------------

export const cropOptions = [
  { value: CropType.WHEAT, label: 'Пшеница', category: 'Зерно' },
  { value: CropType.CORN, label: 'Кукуруза', category: 'Зерно' },
  { value: CropType.BARLEY, label: 'Ячмень', category: 'Зерно' },
  { value: CropType.OATS, label: 'Овёс', category: 'Зерно' },
  { value: CropType.SUNFLOWER, label: 'Подсолнечник', category: 'Масличные' },
  { value: CropType.SOYBEAN, label: 'Соя', category: 'Бобовые' },
  { value: CropType.RAPESEED, label: 'Рапс', category: 'Масличные' },
  { value: CropType.PEAS, label: 'Горох', category: 'Бобовые' },
];

// --------------------------------------------
// REGION OPTIONS (для селектов)
// --------------------------------------------

export const regionOptions = [
  { value: ' Krasnodar', label: 'Краснодарский край' },
  { value: 'rostov', label: 'Ростовская обл.' },
  { value: 'stavropol', label: 'Ставропольский край' },
  { value: 'voronezh', label: 'Воронежская обл.' },
  { value: 'belgorod', label: 'Белгородская обл.' },
  { value: 'lipetsk', label: 'Липецкая обл.' },
  { value: 'tambov', label: 'Тамбовская обл.' },
  { value: 'penza', label: 'Пензенская обл.' },
  { value: 'saratov', label: 'Саратовская обл.' },
  { value: 'kursk', label: 'Курская обл.' },
];

// --------------------------------------------
// QUALITY OPTIONS
// --------------------------------------------

export const qualityOptions = [
  { value: '1', label: '1 класс' },
  { value: '2', label: '2 класс' },
  { value: '3', label: '3 класс' },
  { value: '4', label: '4 класс' },
  { value: 'feed', label: 'Кормовой' },
  { value: 'seed', label: 'Семенной' },
  { value: 'food', label: 'Продовольственный' },
  { value: 'confectionery', label: 'Кондитерский' },
  { value: 'oil', label: 'Масличный' },
  { value: 'gmo', label: 'ГМО' },
  { value: 'non-gmo', label: 'Без ГМО' },
];

// --------------------------------------------
// PAYMENT TERMS OPTIONS
// --------------------------------------------

export const paymentTermsOptions = [
  { value: 'prepayment', label: 'Предоплата' },
  { value: 'postpayment-14', label: 'Постоплата 14 дней' },
  { value: 'postpayment-21', label: 'Постоплата 21 день' },
  { value: 'postpayment-30', label: 'Постоплата 30 дней' },
  { value: '50-50', label: '50/50' },
  { value: 'letter-of-credit', label: 'Аккредитив' },
];

// --------------------------------------------
// BASIS OPTIONS
// --------------------------------------------

export const basisOptions = [
  { value: 'exw', label: 'EXW' },
  { value: 'fca', label: 'FCA' },
  { value: 'cpt', label: 'CPT' },
  { value: 'cif', label: 'CIF' },
  { value: 'fob', label: 'FOB' },
];

// --------------------------------------------
// SAMPLE CALCULATION RESULTS
// --------------------------------------------

export const sampleCalculationResults = {
  marginPerTon: 1250.50,
  totalMargin: 625250.00,
  marginPercent: 7.58,
  financingCost: 15400.00,
  grossMargin: 640650.00,
  vatPayable: 85000.00,
  logisticsCost: 17500.00,
};

// --------------------------------------------
// USER DATA
// --------------------------------------------

export const mockUser = {
  id: 'user-1',
  email: 'trader@agroveles.ru',
  firstName: 'Иван',
  lastName: 'Петров',
  phone: '+7 (999) 123-45-67',
  company: {
    id: 'comp-1',
    name: 'ООО "АгроТрейд"',
    inn: '7701234567',
    kpp: '770101001',
    address: {
      region: 'Московская обл.',
      city: 'Москва',
    },
    phone: '+7 (495) 123-45-67',
    email: 'info@agrotrade.ru',
  },
  role: 'trader' as const,
  isActive: true,
  lastLoginAt: '2026-03-27T08:00:00Z',
};
