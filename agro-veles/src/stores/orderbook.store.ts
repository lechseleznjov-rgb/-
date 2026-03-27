'use client';

import { create } from 'zustand';
import { Order, OrderFilters, OrderSort } from '@/types';
import { OrderType, OrderStatus, CropType } from '@/types/enums';
import { mockOffers, mockRequests } from '@/lib/mock-data';

interface OrderBookStore {
  offers: Order[];
  requests: Order[];
  filters: OrderFilters;
  sort: OrderSort;
  search: string;
  isLoading: boolean;
  activeTab: 'offers' | 'requests';
  setFilter: (filter: Partial<OrderFilters>) => void;
  clearFilters: () => void;
  setSort: (sort: OrderSort) => void;
  setSearch: (search: string) => void;
  setActiveTab: (tab: 'offers' | 'requests') => void;
  getFilteredOrders: () => Order[];
}

export const useOrderBookStore = create<OrderBookStore>((set, get) => ({
  offers: mockOffers,
  requests: mockRequests,
  filters: {},
  sort: { field: 'createdAt', direction: 'desc' },
  search: '',
  isLoading: false,
  activeTab: 'offers',

  setFilter: (filter) =>
    set((state) => ({
      filters: { ...state.filters, ...filter },
    })),

  clearFilters: () => set({ filters: {} }),

  setSort: (sort) => set({ sort }),

  setSearch: (search) => set({ search }),

  setActiveTab: (tab) => set({ activeTab: tab }),

  getFilteredOrders: () => {
    const state = get();
    const orders = state.activeTab === 'offers' ? state.offers : state.requests;

    return orders.filter((order) => {
      // Filter by status
      if (state.filters.status && order.status !== state.filters.status) return false;

      // Filter by crop
      if (state.filters.crop && order.crop !== state.filters.crop) return false;

      // Filter by region
      if (state.filters.region && !order.region.toLowerCase().includes(state.filters.region.toLowerCase())) return false;

      // Filter by price range
      if (state.filters.minPrice && order.price < state.filters.minPrice) return false;
      if (state.filters.maxPrice && order.price > state.filters.maxPrice) return false;

      // Filter by volume range
      if (state.filters.minVolume && order.volume < state.filters.minVolume) return false;
      if (state.filters.maxVolume && order.volume > state.filters.maxVolume) return false;

      // Filter by search
      if (state.search) {
        const searchLower = state.search.toLowerCase();
        const matchesSearch =
          order.cropName.toLowerCase().includes(searchLower) ||
          order.region.toLowerCase().includes(searchLower) ||
          order.city.toLowerCase().includes(searchLower) ||
          order.company.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      return true;
    });
  },
}));
