import { OrderType, OrderStatus, CropType } from './enums';

export interface Order {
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

export interface OrderFilters {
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

export interface OrderSort {
  field: string;
  direction: 'asc' | 'desc';
}
