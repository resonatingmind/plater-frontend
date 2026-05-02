export type OrderStatus = 'NOT_ACCEPTED' | 'ACCEPTED' | 'PREPARING' | 'SERVED';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string | null;
}

export interface Table {
  id: string;
  name: string;
  code: string;
}

export interface Order {
  id: string;
  orderNumber: string | null;
  tableId: string | null;
  table?: Table | null;
  status: OrderStatus;
  totalAmount: number;
  isPaid: boolean;
  paymentMethod: 'CASH' | 'UPI';
  specialInstructions?: string | null;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}
