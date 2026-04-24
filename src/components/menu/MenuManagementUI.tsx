"use client"

import { useState, useEffect } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/services/apiClient'
import CategoryList from './CategoryList'
import ItemList from './ItemList'
import AddCategoryModal from './AddCategoryModal'
import { Plus, UtensilsCrossed } from 'lucide-react'
import MenuManagementSkeleton from './MenuManagementSkeleton'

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
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const { data: categories = [], isLoading } = useQuery<MenuCategory[]>({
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

  if (isLoading) {
    return <MenuManagementSkeleton />
  }

  return (
    <div className="relative min-h-[calc(100vh-160px)]">
      <AddCategoryModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        queryClient={queryClient} 
      />

      {/* Header Section */}
      <div className="flex items-center justify-between gap-6 mb-12">
        <div className="flex-1 min-w-0">
          <h1 className="font-[family-name:var(--font-manrope)] font-black text-3xl md:text-4xl text-[#131b2e] tracking-tight mb-2 truncate">
            Menu
          </h1>
          <p className="text-sm font-medium text-[#7c839b] truncate">
            Manage your categories and menu items.
          </p>
        </div>
        
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="shrink-0 flex items-center gap-2.5 px-6 py-4 bg-black text-white rounded-2xl text-[0.85rem] font-black uppercase tracking-wider hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-xl shadow-black/10"
        >
          <Plus size={18} strokeWidth={3} />
          <span className="hidden sm:inline">Add Category</span>
          <span className="sm:hidden">Category</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* LEFT PANEL: Categories */}
        <div className="w-full lg:w-[280px] shrink-0">
          <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border border-[#f1f3f5] lg:sticky lg:top-8">
            <div className="mb-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#7c839b]">Categories</h3>
            </div>
            <CategoryList 
              categories={categories} 
              activeCategoryId={activeCategory?.id || null} 
              onSelectCategory={(id: string) => setActiveCategoryId(id)}
              queryClient={queryClient}
            />
          </div>
        </div>

        {/* RIGHT PANEL: Items */}
        <div className="flex-1 min-w-0 w-full">
          {activeCategory ? (
            <div className="bg-[#fafafa] rounded-[2.5rem] shadow-xl border border-[#f1f3f5] overflow-hidden flex flex-col">
              <ItemList 
                category={activeCategory} 
                queryClient={queryClient} 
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
