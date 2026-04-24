import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SelectedCustomization } from '@/types/menu'

export interface CartItem {
  cartItemId: string   // unique id for this line item in cart
  menuItemId: string
  name: string
  price: number        // unit price at time of add
  quantity: number
  imageUrl?: string
  customizations?: SelectedCustomization[]
}

interface OrderHistoryItem {
  orderId: string;
  orderNumber?: string;
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  tableName?: string;
  totalAmount: number;
  itemCount: number;
  createdAt: string;
  status?: string;
}

interface CartStore {
  restaurantId: string | null
  restaurantSlug: string | null
  restaurantName: string | null
  tableToken: string | null
  tableName: string | null
  items: CartItem[]
  orderHistory: OrderHistoryItem[]
  
  addItem: (item: Omit<CartItem, 'quantity' | 'cartItemId'> & { quantity?: number }) => void
  removeItem: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, qty: number) => void
  clearCart: () => void
  setRestaurantAndTable: (restaurantId: string, restaurantSlug: string, restaurantName: string, tableToken: string, tableName: string) => void
  addOrderToHistory: (order: OrderHistoryItem) => void
  updateOrderStatus: (orderId: string, status: string) => void
  
  // Computed (accessible through these functions)
  getItemCount: () => number
  getSubtotal: () => number
  getDistinctItemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      restaurantSlug: null,
      restaurantName: null,
      tableToken: null,
      tableName: null,
      items: [],
      orderHistory: [],

      setRestaurantAndTable: (restaurantId, restaurantSlug, restaurantName, tableToken, tableName) => {
        const currentRestaurantId = get().restaurantId
        if (currentRestaurantId && currentRestaurantId !== restaurantId) {
          // Clear cart if switching restaurants
          set({ restaurantId, restaurantSlug, restaurantName, tableToken, tableName, items: [] })
        } else {
          set({ restaurantId, restaurantSlug, restaurantName, tableToken, tableName })
        }
      },

      addOrderToHistory: (order) => set((state) => ({
        orderHistory: [order, ...state.orderHistory.filter(o => o.orderId !== order.orderId)].slice(0, 10) // Keep last 10, unique
      })),

      updateOrderStatus: (orderId, status) => set((state) => ({
        orderHistory: state.orderHistory.map((order) => 
          order.orderId === orderId ? { ...order, status } : order
        )
      })),

      addItem: (newItem) => set((state) => {
        const existingItemIndex = state.items.findIndex(
          (item) => 
            item.menuItemId === newItem.menuItemId && 
            JSON.stringify(item.customizations) === JSON.stringify(newItem.customizations)
        )

        if (existingItemIndex > -1) {
          const updatedItems = [...state.items]
          updatedItems[existingItemIndex].quantity += (newItem as any).quantity || 1
          return { items: updatedItems }
        }

        const cartItemId = `${newItem.menuItemId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        return { 
          items: [...state.items, { ...newItem, cartItemId, quantity: (newItem as any).quantity || 1 }] 
        }
      }),

      removeItem: (cartItemId) => set((state) => ({
        items: state.items.filter((item) => item.cartItemId !== cartItemId)
      })),

      updateQuantity: (cartItemId, qty) => set((state) => ({
        items: qty <= 0 
          ? state.items.filter((item) => item.cartItemId !== cartItemId)
          : state.items.map((item) => 
              item.cartItemId === cartItemId ? { ...item, quantity: qty } : item
            )
      })),

      clearCart: () => set({ items: [] }),

      // Computed
      getItemCount: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
      getSubtotal: () => get().items.reduce((acc, item) => acc + (item.price * item.quantity), 0),
      getDistinctItemCount: () => get().items.length,
    }),
    {
      name: 'plater-cart-storage',
    }
  )
)
