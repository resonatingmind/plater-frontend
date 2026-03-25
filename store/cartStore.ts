import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { SelectedCustomization } from '@/types/menu'

export interface CartItem {
  menuItemId: string
  name: string
  price: number        // unit price at time of add
  quantity: number
  imageUrl?: string
  customizations?: SelectedCustomization[]
  note?: string
}

interface CartStore {
  restaurantId: string | null
  tableToken: string | null
  items: CartItem[]
  
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (menuItemId: string) => void
  updateQuantity: (menuItemId: string, qty: number) => void
  clearCart: () => void
  setRestaurantAndTable: (restaurantId: string, tableToken: string) => void
  
  // Computed (accessible through these functions)
  getItemCount: () => number
  getSubtotal: () => number
  getDistinctItemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      tableToken: null,
      items: [],

      setRestaurantAndTable: (restaurantId, tableToken) => {
        const currentRestaurantId = get().restaurantId
        if (currentRestaurantId && currentRestaurantId !== restaurantId) {
          // Clear cart if switching restaurants
          set({ restaurantId, tableToken, items: [] })
        } else {
          set({ restaurantId, tableToken })
        }
      },

      addItem: (newItem) => set((state) => {
        const existingItemIndex = state.items.findIndex(
          (item) => 
            item.menuItemId === newItem.menuItemId && 
            JSON.stringify(item.customizations) === JSON.stringify(newItem.customizations)
        )

        if (existingItemIndex > -1) {
          const updatedItems = [...state.items]
          updatedItems[existingItemIndex].quantity += 1
          return { items: updatedItems }
        }

        return { items: [...state.items, { ...newItem, quantity: 1 }] }
      }),

      removeItem: (menuItemId) => set((state) => ({
        items: state.items.filter((item) => item.menuItemId !== menuItemId)
      })),

      updateQuantity: (menuItemId, qty) => set((state) => ({
        items: qty <= 0 
          ? state.items.filter((item) => item.menuItemId !== menuItemId)
          : state.items.map((item) => 
              item.menuItemId === menuItemId ? { ...item, quantity: qty } : item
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
      storage: createJSONStorage(() => sessionStorage),
    }
  )
)
