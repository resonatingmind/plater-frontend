import apiClient from './apiClient';
import { Order, OrderStatus } from '@/types/orders';

export const ordersService = {
  async getOrders(): Promise<Order[]> {
    const response = await apiClient.get('/orders');
    return response.data;
  },

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    const response = await apiClient.patch(`/orders/${id}/status`, { status });
    return response.data;
  },

  async updatePayment(id: string, isPaid: boolean): Promise<Order> {
    const response = await apiClient.patch(`/orders/${id}/payment`, { isPaid });
    return response.data;
  },
  
  async createOrder(payload: any): Promise<Order> {
    const response = await apiClient.post('/orders', payload);
    return response.data;
  }
};
