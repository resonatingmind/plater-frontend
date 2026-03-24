import apiClient from './apiClient';
import { UserRole } from '@/store/useAuthStore';

export const authService = {
  async login(data: any, role: UserRole) {
    const endpoint = role === 'owner' ? '/auth/owner/login' : '/auth/customer/login';
    const response = await apiClient.post(endpoint, data);
    return response.data;
  },

  async signup(data: any) {
    const response = await apiClient.post('/auth/owner/signup', data);
    return response.data;
  },

  async logout() {
    await apiClient.post('/auth/logout');
  },

  async verifyOtp(data: { phone: string; otp: string }) {
    const response = await apiClient.post('/auth/customer/verify-otp', data);
    return response.data;
  }
};
