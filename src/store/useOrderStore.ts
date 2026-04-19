import { create } from 'zustand';

export type OrderStatus = 'CREATED' | 'ACCEPTED' | 'PREPARING' | 'READY';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
}

export interface Order {
  id: string;
  status: OrderStatus;
  items: OrderItem[];
  estimatedTime: string;
  paymentMethod: 'ONLINE' | 'CASH';
}

interface OrderStore {
  order: Order | null;
  setOrder: (order: Order) => void;
  updateStatus: (status: OrderStatus) => void;
  clearOrder: () => void;
}

export const useOrderStore = create<OrderStore>((set) => ({
  order: {
    id: 'PLT-7821',
    status: 'CREATED',
    items: [
      { id: '1', name: 'Classic Truffle Burger', quantity: 2 },
      { id: '2', name: 'Peri-Peri Fries', quantity: 1 },
      { id: '3', name: 'Iced Peach Tea', quantity: 1 },
    ],
    estimatedTime: '15-20 mins',
    paymentMethod: 'ONLINE',
  },
  setOrder: (order) => set({ order }),
  updateStatus: (status) => set((state) => ({
    order: state.order ? { ...state.order, status } : null
  })),
  clearOrder: () => set({ order: null }),
}));
