"use client"

import { useState } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Plus, SearchIcon } from 'lucide-react'
import { MenuCategory, MenuItem } from './MenuManagementUI'
import MenuItemRow from './MenuItemRow'
import apiClient from '@/services/apiClient'
import toast from 'react-hot-toast'
import { QueryClient } from '@tanstack/react-query'
import MenuItemModal from './MenuItemModal'

export default function ItemList({ 
  category,
  queryClient
}: {
  category: MenuCategory
  queryClient: QueryClient
}) {
  const [search, setSearch] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const filteredItems = category.items.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    if (active.id !== over?.id && over) {
      const oldIndex = category.items.findIndex(i => i.id === active.id)
      const newIndex = category.items.findIndex(i => i.id === over.id)
      
      const newItems = arrayMove(category.items, oldIndex, newIndex)
      
      // Update cache
      queryClient.setQueryData(['menu'], (old: MenuCategory[]) => 
        old.map(c => c.id === category.id ? { ...c, items: newItems } : c)
      )

      try {
        const payload = newItems.map((item, index) => ({ id: item.id, position: index }))
        await apiClient.put('/menu/items/reorder', { items: payload })
      } catch (e) {
        toast.error("Failed to reorder items")
        queryClient.invalidateQueries({ queryKey: ['menu'] })
      }
    }
  }

  return (
    <div className="flex flex-col bg-white rounded-[2rem] shadow-sm border border-[#f1f3f5]">
      {/* Header & Search */}
      <div className="p-6 border-b border-[#f1f3f5] shrink-0 sticky top-0 md:relative bg-white z-10 flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[#131b2e] truncate">{category.name}</h2>
          <p className="text-sm font-medium text-[#7c839b]">{category.items.length} items</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              className="w-full bg-[#f8f9fa] rounded-xl pl-9 pr-4 py-2.5 text-sm font-medium outline-none border border-transparent focus:border-black/10 focus:bg-white transition-all"
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button 
            className="shrink-0 flex items-center justify-center bg-black text-white w-10 h-10 rounded-xl hover:bg-[#131b2e] transition-colors active:scale-95"
            onClick={() => setIsAdding(true)}
            title="Add Item"
          >
            <Plus size={20} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Items Area */}
      <div className="w-full p-4 md:p-6 bg-[#fafafa] pb-10 md:pb-12">
        
        <MenuItemModal 
          isOpen={isAdding} 
          onClose={() => setIsAdding(false)} 
          categoryId={category.id}
          queryClient={queryClient} 
        />

        {filteredItems.length === 0 && !isAdding ? (
          <div className="flex flex-col items-center justify-center p-12 mt-12 bg-white rounded-3xl border border-dashed border-gray-200">
             <div className="bg-gray-50 rounded-full p-4 mb-4">
               <SearchIcon className="w-8 h-8 text-gray-400" />
             </div>
             <p className="text-gray-500 font-medium">No items found.</p>
             {!search && (
               <button 
                onClick={() => setIsAdding(true)} 
                className="mt-4 text-sm font-bold flex flex-col items-center gap-2 text-black hover:opacity-70 transition-opacity"
               >
                 <span>Add your first item here.</span>
               </button>
             )}
          </div>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={filteredItems.map(i => i.id)} strategy={verticalListSortingStrategy}>
              <div className="flex flex-col gap-3">
                {filteredItems.map((item) => (
                  <MenuItemRow 
                    key={item.id} 
                    item={item} 
                    queryClient={queryClient} 
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  )
}
