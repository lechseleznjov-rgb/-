import {
  CropType,
  ListingBoard,
  ListingSource,
  OrderStatus,
  OrderType,
} from './enums';

export interface Order {
  id: string;
  board: ListingBoard;
  source: ListingSource;
  type: OrderType;
  status: OrderStatus;
  published: boolean;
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
  isAcceptance: boolean;
  paymentDays: number;
  comments: string;
}

export interface OrderFilters {
  status?: OrderStatus;
  crop?: CropType;
  region?: string;
  minPrice?: number;
  maxPrice?: number;
  minVolume?: number;
  maxVolume?: number;
  acceptanceOnly?: boolean;
  search?: string;
}

export interface OrderSort {
  field: 'updatedAt' | 'price' | 'volume' | 'paymentDays';
  direction: 'asc' | 'desc';
}

export type OrderDraft = Omit<Order, 'id' | 'createdAt' | 'updatedAt'>;
