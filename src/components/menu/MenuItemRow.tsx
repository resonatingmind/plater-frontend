"use client"

import { useState } from 'react'
import Image from 'next/image'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2, Edit2, ImageIcon } from 'lucide-react'
import { MenuItem } from './MenuManagementUI'
import apiClient from '@/services/apiClient'
import toast from 'react-hot-toast'
import { useMutation, QueryClient } from '@tanstack/react-query'
import MenuItemModal from './MenuItemModal'

export default function MenuItemRow({ item, queryClient }: { item: MenuItem, queryClient: QueryClient }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })

  const [isEditingName, setIsEditingName] = useState(false)
  const [isEditingPrice, setIsEditingPrice] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [name, setName] = useState(item.name)
  const [price, setPrice] = useState(item.price.toString())
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)

  const updateMutation = useMutation({
    mutationFn: (fields: Partial<MenuItem>) => apiClient.put(`/menu/items/${item.id}`, fields),
    onMutate: async (newFields) => {
      await queryClient.cancelQueries({ queryKey: ['menu'] })
      const previousMenu = queryClient.getQueryData(['menu'])
      queryClient.setQueryData(['menu'], (old: any[] | undefined) => 
        old?.map((cat: any) => ({
          ...cat,
          items: cat.items.map((i: any) => i.id === item.id ? { ...i, ...newFields } : i)
        }))
      )
      return { previousMenu }
    },
    onError: (err, variables, context: any) => {
      if (context?.previousMenu) {
        queryClient.setQueryData(['menu'], context.previousMenu)
      }
      toast.error('Failed to update item')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['menu'] })
    }
  })

  const deleteMutation = useMutation({
    mutationFn: () => apiClient.delete(`/menu/items/${item.id}`),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['menu'] })
      const previousMenu = queryClient.getQueryData(['menu'])
      queryClient.setQueryData(['menu'], (old: any[] | undefined) => 
        old?.map((cat: any) => ({
          ...cat,
          items: cat.items.filter((i: any) => i.id !== item.id)
        }))
      )
      return { previousMenu }
    },
    onSuccess: () => {
      toast.success('Item deleted')
    },
    onError: (err, variables, context: any) => {
      if (context?.previousMenu) {
        queryClient.setQueryData(['menu'], context.previousMenu)
      }
      toast.error('Failed to delete item')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['menu'] })
    }
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 20 : 1,
    boxShadow: isDragging ? '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' : 'none',
  }

  const handleUpdate = (field: Partial<MenuItem>) => {
    updateMutation.mutate(field)
  }

  const handleNameSave = () => {
    if (name !== item.name && name.trim()) {
      handleUpdate({ name: name.trim() })
    } else {
      setName(item.name)
    }
    setIsEditingName(false)
  }

  const handlePriceSave = () => {
    const val = parseFloat(price)
    if (!isNaN(val) && val !== item.price) {
      handleUpdate({ price: val })
    } else {
      setPrice(item.price.toString())
    }
    setIsEditingPrice(false)
  }

  const toggleAvailability = () => {
    handleUpdate({ isAvailable: !item.isAvailable })
  }

  const toggleFoodType = () => {
    handleUpdate({ foodType: item.foodType === 'VEG' ? 'NON_VEG' : 'VEG' })
  }

  const handleDelete = () => {
    deleteMutation.mutate()
  }

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={`group relative bg-white rounded-2xl border border-[#f1f3f5] transition-all hover:border-black/10 hover:shadow-sm ${isDragging ? 'opacity-90' : ''}`}
      >
        {/* Desktop & Mobile Main Row Container */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 p-3 md:p-4">
          
          <div className="flex items-center gap-3 flex-1">
            {/* Drag Handle */}
            <div 
              {...attributes} 
              {...listeners}
              className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-black p-1 shrink-0"
            >
              <GripVertical size={18} />
            </div>

            {/* Image Section */}
            <div 
              className="w-16 h-16 md:w-16 md:h-16 rounded-xl bg-gray-100 shrink-0 overflow-hidden relative group/img cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              {item.imageUrl ? (
                <Image 
                  src={item.imageUrl} 
                  alt={item.name} 
                  fill
                  unoptimized={true}
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50 border border-dashed border-gray-200 rounded-xl">
                  <ImageIcon size={20} strokeWidth={1.5} />
                </div>
              )}
            </div>

            {/* Name and Price Section (Stacked on Mobile, Row on Desktop) */}
            <div className="flex-1 min-w-0 pr-2 flex flex-col md:gap-0.5">
              <div className="flex items-center gap-2">
                {/* Veg/Non-Veg Dot */}
                <button 
                  onClick={toggleFoodType}
                  className={`w-3.5 h-3.5 shrink-0 rounded-sm border-[1.5px] flex items-center justify-center p-[2px] transition-colors ${item.foodType === 'VEG' ? 'border-green-600' : 'border-red-600'}`}
                  title={`Toggle ${item.foodType}`}
                >
                  <div className={`w-full h-full rounded-full ${item.foodType === 'VEG' ? 'bg-green-600' : 'bg-red-600'}`}></div>
                </button>
                
                {/* Editor for Name - Desktop ONLY Inline */}
                <div className="flex-1 min-w-0">
                  <div className="hidden md:block">
                    {isEditingName ? (
                      <input 
                        autoFocus
                        className="text-base font-bold text-[#131b2e] outline-none w-full bg-gray-50 px-1 -ml-1 rounded"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onBlur={handleNameSave}
                        onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
                      />
                    ) : (
                      <span 
                        className="text-base font-bold text-[#131b2e] truncate cursor-text block hover:bg-gray-50 rounded -ml-1 px-1 transition-colors"
                        onClick={() => setIsEditingName(true)}
                      >
                        {item.name}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span 
                      className="md:hidden text-base font-bold text-[#131b2e] truncate-2 block line-clamp-2"
                      onClick={() => setIsModalOpen(true)}
                    >
                      {item.name}
                    </span>
                    {item.isBestseller && (
                      <span className="shrink-0 bg-[#fff4ec] text-[#904d00] text-[10px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-tight">
                        ⭐ Bestseller
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Description - Desktop/Mobile (Limited lines) */}
              {item.description && (
                <p className="text-[11px] md:text-xs text-[#7c839b] line-clamp-2 mt-0.5 md:mt-0 font-medium leading-relaxed">
                  {item.description}
                </p>
              )}

              <div className="flex items-center gap-1 mt-1 md:mt-0">
                <span className="text-gray-400 font-bold text-xs md:text-sm">₹</span>
                {/* Desktop ONLY Inline Price Editor */}
                <div className="hidden md:block">
                  {isEditingPrice ? (
                    <input 
                      autoFocus
                      type="number"
                      className="text-sm font-bold text-gray-700 outline-none w-20 bg-gray-50 px-1 rounded -ml-1"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      onBlur={handlePriceSave}
                      onKeyDown={(e) => e.key === 'Enter' && handlePriceSave()}
                    />
                  ) : (
                    <span 
                      className="text-sm font-bold text-gray-700 cursor-text hover:bg-gray-50 rounded -ml-1 px-1 transition-colors"
                      onClick={() => setIsEditingPrice(true)}
                    >
                      {item.price}
                    </span>
                  )}
                </div>
                {/* Mobile Price Display */}
                <span className="md:hidden text-sm font-bold text-gray-900">
                  {item.price}
                </span>
              </div>
            </div>
          </div>

          {/* Actions Section */}
          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 border-[#f1f3f5] pt-3 md:pt-0 mt-1 md:mt-0">
            <div className="flex items-center gap-3">
              {/* Availability Toggle */}
              <label className={`flex items-center cursor-pointer gap-2 ${updateMutation.isPending ? 'opacity-60 pointer-events-none' : ''}`}>
                <span className="text-[11px] font-black uppercase tracking-wider text-gray-400">Available</span>
                <div className="relative">
                  <input type="checkbox" className="sr-only" checked={item.isAvailable} onChange={toggleAvailability} />
                  <div className={`block w-9 h-5 rounded-full transition-colors ${item.isAvailable ? 'bg-black' : 'bg-gray-200'}`}></div>
                  <div className={`absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition-transform ${item.isAvailable ? 'transform translate-x-4' : ''}`}></div>
                </div>
              </label>
            </div>

            <div className={`flex items-center gap-2 ${deleteMutation.isPending ? 'opacity-50 pointer-events-none' : ''}`}>
              <button 
                className="text-gray-400 hover:text-black p-2 rounded-xl hover:bg-gray-100 transition-colors"
                onClick={() => setIsModalOpen(true)}
                title="Edit Item"
              >
                <Edit2 size={18} />
              </button>

              {showConfirmDelete ? (
                <div className="flex items-center gap-1 bg-red-50 rounded-lg p-0.5">
                   <button onClick={handleDelete} className="text-[10px] font-bold text-white bg-red-500 px-2 py-1 rounded-md">Delete</button>
                   <button onClick={() => setShowConfirmDelete(false)} className="text-[10px] font-bold text-gray-500 px-2 py-1 rounded-md">No</button>
                </div>
              ) : (
                <button 
                  className="text-gray-400 hover:text-red-500 p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setShowConfirmDelete(true)
                    setTimeout(() => setShowConfirmDelete(false), 5000)
                  }}
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <MenuItemModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        item={item} 
        queryClient={queryClient} 
      />
    </>
  )
}
