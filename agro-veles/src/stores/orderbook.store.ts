'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { mockOrders } from '@/lib/mock-data';
import { Order, OrderDraft, OrderFilters, OrderSort } from '@/types';
import { ListingBoard } from '@/types/enums';

interface OrderBookStore {
  orders: Order[];
  filters: OrderFilters;
  sort: OrderSort;
  search: string;
  isLoading: boolean;
  activeBoard: ListingBoard;
  setFilter: (filter: Partial<OrderFilters>) => void;
  clearFilters: () => void;
  setSort: (sort: OrderSort) => void;
  setSearch: (search: string) => void;
  setActiveBoard: (board: ListingBoard) => void;
  getVisibleOrders: (board?: ListingBoard, includeDrafts?: boolean) => Order[];
  getBoardCount: (board: ListingBoard, includeDrafts?: boolean) => number;
  createOrder: (draft: OrderDraft) => string;
  updateOrder: (id: string, draft: OrderDraft) => void;
  deleteOrder: (id: string) => void;
  togglePublished: (id: string) => void;
}

function sortOrders(orders: Order[], sort: OrderSort): Order[] {
  return [...orders].sort((left, right) => {
    const directionFactor = sort.direction === 'asc' ? 1 : -1;

    switch (sort.field) {
      case 'price':
        return (left.price - right.price) * directionFactor;
      case 'volume':
        return (left.volume - right.volume) * directionFactor;
      case 'paymentDays':
        return (left.paymentDays - right.paymentDays) * directionFactor;
      case 'updatedAt':
      default:
        return (
          (new Date(left.updatedAt).getTime() - new Date(right.updatedAt).getTime()) * directionFactor
        );
    }
  });
}

function filterOrders(
  orders: Order[],
  filters: OrderFilters,
  search: string,
  board: ListingBoard,
  sort: OrderSort,
  includeDrafts = false
): Order[] {
  const normalizedSearch = search.trim().toLowerCase();

  const filtered = orders.filter((order) => {
    if (order.board !== board) {
      return false;
    }

    if (!includeDrafts && !order.published) {
      return false;
    }

    if (filters.status && order.status !== filters.status) {
      return false;
    }

    if (filters.crop && order.crop !== filters.crop) {
      return false;
    }

    if (filters.region && order.region !== filters.region) {
      return false;
    }

    if (filters.minPrice !== undefined && order.price < filters.minPrice) {
      return false;
    }

    if (filters.maxPrice !== undefined && order.price > filters.maxPrice) {
      return false;
    }

    if (filters.minVolume !== undefined && order.volume < filters.minVolume) {
      return false;
    }

    if (filters.maxVolume !== undefined && order.volume > filters.maxVolume) {
      return false;
    }

    if (filters.acceptanceOnly && !order.isAcceptance) {
      return false;
    }

    if (normalizedSearch) {
      const searchableValues = [
        order.cropName,
        order.region,
        order.city,
        order.company,
        order.author,
        order.comments,
      ];

      if (!searchableValues.some((value) => value.toLowerCase().includes(normalizedSearch))) {
        return false;
      }
    }

    return true;
  });

  return sortOrders(filtered, sort);
}

export const useOrderBookStore = create<OrderBookStore>()(
  persist(
    (set, get) => ({
      orders: mockOrders,
      filters: {},
      sort: { field: 'updatedAt', direction: 'desc' },
      search: '',
      isLoading: false,
      activeBoard: ListingBoard.COMPANY_OFFERS,

      setFilter: (filter) =>
        set((state) => ({
          filters: { ...state.filters, ...filter },
        })),

      clearFilters: () =>
        set({
          filters: {},
          search: '',
          sort: { field: 'updatedAt', direction: 'desc' },
        }),

      setSort: (sort) => set({ sort }),

      setSearch: (search) => set({ search }),

      setActiveBoard: (activeBoard) => set({ activeBoard }),

      getVisibleOrders: (board, includeDrafts = false) => {
        const state = get();

        return filterOrders(
          state.orders,
          state.filters,
          state.search,
          board ?? state.activeBoard,
          state.sort,
          includeDrafts
        );
      },

      getBoardCount: (board, includeDrafts = false) => {
        const state = get();

        return state.orders.filter((order) => {
          if (order.board !== board) {
            return false;
          }

          return includeDrafts ? true : order.published;
        }).length;
      },

      createOrder: (draft) => {
        const timestamp = new Date().toISOString();
        const order: Order = {
          ...draft,
          id: crypto.randomUUID(),
          createdAt: timestamp,
          updatedAt: timestamp,
        };

        set((state) => ({
          orders: sortOrders([order, ...state.orders], state.sort),
        }));

        return order.id;
      },

      updateOrder: (id, draft) => {
        set((state) => ({
          orders: sortOrders(
            state.orders.map((order) =>
              order.id === id
                ? {
                    ...order,
                    ...draft,
                    updatedAt: new Date().toISOString(),
                  }
                : order
            ),
            state.sort
          ),
        }));
      },

      deleteOrder: (id) => {
        set((state) => ({
          orders: state.orders.filter((order) => order.id !== id),
        }));
      },

      togglePublished: (id) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id
              ? {
                  ...order,
                  published: !order.published,
                  updatedAt: new Date().toISOString(),
                }
              : order
          ),
        }));
      },
    }),
    {
      name: 'agroveles-orderbook',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        orders: state.orders,
      }),
    }
  )
);
