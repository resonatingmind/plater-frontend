import apiClient from './apiClient';

export interface AnalyticsData {
  kpis: {
    totalRevenue: { value: number; change: number };
    totalOrders: { value: number; change: number };
    averageOrderValue: { value: number; change: number };
  };
  revenueChart: { time: string; revenue: number }[];
  topItems: { 
    name: string; 
    orders: number; 
    revenue: number; 
    price: number; 
    imageUrl?: string | null 
  }[];
  recentOrders: {
    id: string;
    amount: number;
    status: string;
    time: string;
  }[];
}

export const analyticsService = {
  getAnalytics: async (range: 'today' | '7days' | '30days'): Promise<AnalyticsData> => {
    const response = await apiClient.get(`/orders/analytics`, {
      params: { range }
    });
    return response.data;
  }
};
