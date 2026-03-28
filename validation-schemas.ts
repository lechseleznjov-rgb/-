// ============================================
// AGRO VELES — VALIDATION SCHEMAS
// Zod схемы для валидации форм
// ============================================

import { z } from 'zod';
import { UserMode, TaxMode, OrderType, OrderStatus, CropType } from './types';

// --------------------------------------------
// CALCULATOR SCHEMAS
// --------------------------------------------

export const calculatorInputSchema = z.object({
  mode: z.nativeEnum(UserMode),
  taxMode: z.nativeEnum(TaxMode),
  
  sellerPrice: z
    .number()
    .min(0, 'Цена не может быть отрицательной')
    .max(1000000, 'Цена слишком высока')
    .nullable(),
  sellerPriceWithVAT: z.boolean(),
  
  buyerPrice: z
    .number()
    .min(0, 'Цена не может быть отрицательной')
    .max(1000000, 'Цена слишком высока')
    .nullable(),
  buyerPriceWithVAT: z.boolean(),
  
  otherCosts: z
    .number()
    .min(0, 'Расходы не могут быть отрицательными')
    .max(100000, 'Сумма слишком высока')
    .nullable(),
  otherCostsWithVAT: z.boolean(),
  
  volume: z
    .number()
    .min(0, 'Объём не может быть отрицательным')
    .max(100000, 'Объём слишком большой')
    .nullable(),
  
  distance: z
    .number()
    .min(0, 'Расстояние не может быть отрицательным')
    .max(10000, 'Расстояние слишком большое')
    .nullable(),
  
  tariff: z
    .number()
    .min(0, 'Тариф не может быть отрицательным')
    .max(100, 'Тариф слишком высокий')
    .default(3.5),
  
  paymentDays: z
    .number()
    .min(0, 'Срок не может быть отрицательным')
    .max(365, 'Срок слишком большой')
    .default(0),
  
  financingRate: z
    .number()
    .min(0, 'Ставка не может быть отрицательной')
    .max(100, 'Ставка слишком высокая')
    .default(18),
  
  useAgrovelesLogistics: z.boolean().default(false),
  proposeAgroveles: z.boolean().default(false),
});

export type CalculatorInputData = z.infer<typeof calculatorInputSchema>;

// Schema for form validation (with required fields check)
export const calculatorFormSchema = calculatorInputSchema.refine(
  (data) => {
    // At least seller price and volume should be filled for calculation
    return data.sellerPrice !== null && data.sellerPrice > 0 && 
           data.volume !== null && data.volume > 0;
  },
  {
    message: 'Укажите цену продавца и объём для расчёта',
    path: ['sellerPrice'],
  }
);

export type CalculatorFormData = z.infer<typeof calculatorFormSchema>;

// --------------------------------------------
// ORDER SCHEMAS
// --------------------------------------------

export const orderSchema = z.object({
  id: z.string().uuid(),
  type: z.nativeEnum(OrderType),
  status: z.nativeEnum(OrderStatus),
  crop: z.nativeEnum(CropType),
  cropName: z.string().min(1, 'Укажите название культуры').max(100),
  quality: z.string().min(1, 'Укажите качество').max(50),
  volume: z.number().min(1, 'Объём должен быть больше 0').max(100000),
  price: z.number().min(1, 'Цена должна быть больше 0').max(1000000),
  priceWithVAT: z.boolean(),
  region: z.string().min(1, 'Укажите регион').max(100),
  city: z.string().min(1, 'Укажите город').max(100),
  basis: z.string().min(1, 'Укажите базис').max(20),
  deliveryWindow: z.string().min(1, 'Укажите срок поставки').max(50),
  paymentTerms: z.string().min(1, 'Укажите условия оплаты').max(100),
  logistics: z.string().min(1, 'Укажите условия логистики').max(100),
  author: z.string().min(1).max(100),
  company: z.string().min(1).max(100),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  priority: z.enum(['high', 'medium', 'low']),
  comments: z.string().max(500).default(''),
});

export type OrderData = z.infer<typeof orderSchema>;

// Schema for creating new order
export const createOrderSchema = orderSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  author: true,
  company: true,
}).extend({
  status: z.literal(OrderStatus.DRAFT).optional().default(OrderStatus.DRAFT),
});

export type CreateOrderData = z.infer<typeof createOrderSchema>;

// --------------------------------------------
// ORDER FILTER SCHEMAS
// --------------------------------------------

export const orderFiltersSchema = z.object({
  type: z.nativeEnum(OrderType).optional(),
  status: z.nativeEnum(OrderStatus).optional(),
  crop: z.nativeEnum(CropType).optional(),
  region: z.string().optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  minVolume: z.number().min(0).optional(),
  maxVolume: z.number().min(0).optional(),
  search: z.string().max(100).optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

export type OrderFiltersData = z.infer<typeof orderFiltersSchema>;

// --------------------------------------------
// USER SCHEMAS
// --------------------------------------------

export const addressSchema = z.object({
  region: z.string().min(1).max(100),
  district: z.string().max(100).optional(),
  city: z.string().max(100).optional(),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }).optional(),
});

export const companySchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(200),
  inn: z.string().regex(/^\d{10}$|^\d{12}$/, 'ИНН должен содержать 10 или 12 цифр'),
  kpp: z.string().regex(/^\d{9}$/, 'КПП должен содержать 9 цифр').optional(),
  address: addressSchema,
  phone: z.string().regex(/^\+7\s?\(\d{3}\)\s?\d{3}-?\d{2}-?\d{2}$/).optional(),
  email: z.string().email().optional(),
});

export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  phone: z.string().regex(/^\+7\s?\(\d{3}\)\s?\d{3}-?\d{2}-?\d{2}$/).optional(),
  company: companySchema,
  role: z.enum(['admin', 'manager', 'trader', 'viewer']),
  isActive: z.boolean().default(true),
  lastLoginAt: z.string().datetime().optional(),
});

export type UserData = z.infer<typeof userSchema>;

// --------------------------------------------
// AUTH SCHEMAS
// --------------------------------------------

export const loginSchema = z.object({
  email: z.string().email('Введите корректный email'),
  password: z.string().min(8, 'Пароль должен быть не менее 8 символов'),
  rememberMe: z.boolean().default(false),
});

export type LoginData = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  email: z.string().email('Введите корректный email'),
  password: z.string()
    .min(8, 'Пароль должен быть не менее 8 символов')
    .regex(/[A-Z]/, 'Пароль должен содержать заглавную букву')
    .regex(/[a-z]/, 'Пароль должен содержать строчную букву')
    .regex(/[0-9]/, 'Пароль должен содержать цифру'),
  confirmPassword: z.string(),
  firstName: z.string().min(1, 'Введите имя').max(50),
  lastName: z.string().min(1, 'Введите фамилию').max(50),
  companyName: z.string().min(1, 'Введите название компании').max(200),
  inn: z.string().regex(/^\d{10}$|^\d{12}$/, 'Введите корректный ИНН'),
  agreeTerms: z.literal(true, {
    errorMap: () => ({ message: 'Необходимо согласие с условиями' }),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Пароли не совпадают',
  path: ['confirmPassword'],
});

export type RegisterData = z.infer<typeof registerSchema>;

// --------------------------------------------
// CALCULATION RESULT SCHEMAS
// --------------------------------------------

export const calculationResultSchema = z.object({
  marginPerTon: z.number(),
  totalMargin: z.number(),
  marginPercent: z.number(),
  financingCost: z.number(),
  grossMargin: z.number(),
  vatPayable: z.number(),
  logisticsCost: z.number(),
});

export type CalculationResultData = z.infer<typeof calculationResultSchema>;

// --------------------------------------------
// SAVED CALCULATION SCHEMAS
// --------------------------------------------

export const savedCalculationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  inputs: calculatorInputSchema,
  results: calculationResultSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type SavedCalculationData = z.infer<typeof savedCalculationSchema>;

// --------------------------------------------
// API RESPONSE SCHEMAS
// --------------------------------------------

export const apiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  field: z.string().optional(),
  details: z.record(z.array(z.string())).optional(),
  timestamp: z.string().datetime(),
});

export type ApiErrorData = z.infer<typeof apiErrorSchema>;

export const paginationMetaSchema = z.object({
  page: z.number().min(1),
  limit: z.number().min(1).max(100),
  total: z.number().min(0),
  totalPages: z.number().min(0),
  hasNext: z.boolean(),
  hasPrev: z.boolean(),
});

export type PaginationMetaData = z.infer<typeof paginationMetaSchema>;

export const paginatedResponseSchema = <T extends z.ZodType>(dataSchema: T) =>
  z.object({
    data: z.array(dataSchema),
    meta: paginationMetaSchema,
  });

// --------------------------------------------
// UTILITY VALIDATION FUNCTIONS
// --------------------------------------------

/**
 * Validates if a number is a valid price
 */
export function isValidPrice(value: unknown): value is number {
  return typeof value === 'number' && 
         !isNaN(value) && 
         value >= 0 && 
         value <= 1000000;
}

/**
 * Validates if a number is a valid volume
 */
export function isValidVolume(value: unknown): value is number {
  return typeof value === 'number' && 
         !isNaN(value) && 
         value >= 0 && 
         value <= 100000;
}

/**
 * Validates Russian INN
 */
export function isValidINN(inn: string): boolean {
  return /^\d{10}$|^\d{12}$/.test(inn);
}

/**
 * Validates Russian phone number
 */
export function isValidPhone(phone: string): boolean {
  return /^\+7\s?\(\d{3}\)\s?\d{3}-?\d{2}-?\d{2}$/.test(phone);
}

/**
 * Sanitizes a string input
 */
export function sanitizeString(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .slice(0, 1000); // Limit length
}
