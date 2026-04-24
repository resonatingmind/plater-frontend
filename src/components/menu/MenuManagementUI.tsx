"use client"

import { useState, useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/services/apiClient'
import CategoryList from './CategoryList'
import ItemList from './ItemList'
import AddCategoryModal from './AddCategoryModal'
import MenuItemModal from './MenuItemModal'
import { Plus, UtensilsCrossed } from 'lucide-react'

export interface MenuItem {
  id: string
  categoryId: string
  name: string
  description: string | null
  price: number
  foodType: 'VEG' | 'NON_VEG'
  imageUrl: string | null
  isAvailable: boolean
  isBestseller: boolean
  position: number
}

export interface MenuCategory {
  id: string
  name: string
  position: number
  items: MenuItem[]
}

export default function MenuManagementUI() {
  const queryClient = useQueryClient()
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)
  const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false)
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false)

  const { data: categories = [], isLoading, isFetching } = useQuery<MenuCategory[]>({
    queryKey: ['menu'],
    queryFn: async () => {
      const res = await apiClient.get('/menu')
      return res.data.data
    }
  })

  // Set initial active category if none selected
  useEffect(() => {
    if (!activeCategoryId && categories && categories.length > 0) {
      setActiveCategoryId(categories[0].id)
    }
  }, [categories, activeCategoryId])

  const activeCategory = categories?.find(c => c.id === activeCategoryId) || categories?.[0]
  const showSkeleton = isLoading || (isFetching && categories.length === 0)

  return (
    <div className="relative min-h-[calc(100vh-160px)]">
      <AddCategoryModal 
        isOpen={isAddCategoryModalOpen} 
        onClose={() => setIsAddCategoryModalOpen(false)} 
        queryClient={queryClient} 
      />

      <MenuItemModal 
        isOpen={isAddItemModalOpen} 
        onClose={() => setIsAddItemModalOpen(false)} 
        categoryId={activeCategoryId || categories?.[0]?.id || ''}
        queryClient={queryClient} 
      />

      {/* Header Section */}
      <div className="flex items-center justify-between gap-6 mb-12">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-black text-3xl md:text-4xl text-[#131b2e] tracking-tight truncate">
              Menu
            </h1>
            <div className={`h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)] ${isFetching ? 'animate-bounce' : 'animate-pulse'}`} />
          </div>
          <p className="text-sm font-medium text-[#7c839b] truncate">
            {isFetching ? 'Syncing your kitchen menu...' : 'Manage your categories and menu items.'}
          </p>
        </div>
        
        <button 
          disabled={!activeCategory}
          onClick={() => setIsAddItemModalOpen(true)}
          className="shrink-0 flex items-center gap-2.5 px-6 py-4 bg-black text-white rounded-2xl text-[0.85rem] font-black uppercase tracking-wider hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-xl shadow-black/10 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
        >
          <Plus size={18} strokeWidth={3} />
          <span className="hidden sm:inline">Add Item</span>
          <span className="sm:hidden">Item</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* LEFT PANEL: Categories */}
        <div className="w-full lg:w-[280px] shrink-0">
          <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border border-[#f1f3f5] lg:sticky lg:top-8">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#7c839b]">Categories</h3>
              <button 
                onClick={() => setIsAddCategoryModalOpen(true)}
                className="p-1.5 rounded-lg bg-gray-50 hover:bg-black hover:text-white transition-all text-[#131b2e]"
                title="Add New Category"
              >
                <Plus size={14} strokeWidth={3} />
              </button>
            </div>
            <CategoryList 
              categories={categories} 
              activeCategoryId={activeCategory?.id || null} 
              onSelectCategory={(id: string) => setActiveCategoryId(id)}
              queryClient={queryClient}
              isLoading={showSkeleton}
            />
          </div>
        </div>

        {/* RIGHT PANEL: Items */}
        <div className="flex-1 min-w-0 w-full">
          {activeCategory || showSkeleton ? (
            <div className="bg-[#fafafa] rounded-[2.5rem] shadow-xl border border-[#f1f3f5] overflow-hidden flex flex-col">
              <ItemList 
                category={activeCategory || { id: '', name: 'Loading...', items: [], position: 0 }} 
                queryClient={queryClient} 
                isLoading={showSkeleton}
              />
            </div>
          ) : (
            <div className="bg-white rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center shadow-xl border border-[#f1f3f5]">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <UtensilsCrossed size={40} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-[#131b2e] mb-2">
                {categories.length === 0 ? "Menu is empty" : "No category selected"}
              </h3>
              <p className="text-[#7c839b] max-w-xs text-sm font-medium">
                {categories.length === 0 
                  ? "Start by creating a category on the left." 
                  : "Select a category from the left to view and manage its items."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
