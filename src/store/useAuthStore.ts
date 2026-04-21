import { create } from 'zustand';

export type UserRole = 'customer' | 'owner' | 'OWNER' | 'CUSTOMER' | null;

interface User {
  id: string;
  phone?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: UserRole;
}

interface AuthState {
  user: User | null;
  role: UserRole;
  isAuthenticated: boolean;
  setAuth: (user: User | null, role: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  isAuthenticated: false,
  setAuth: (user, role) => set({ user, role, isAuthenticated: !!user }),
  logout: () => set({ user: null, role: null, isAuthenticated: false }),
}));
