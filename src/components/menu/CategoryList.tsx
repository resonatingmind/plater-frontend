"use client"

import { useState } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2 } from 'lucide-react'
import { MenuCategory } from './MenuManagementUI'
import apiClient from '@/services/apiClient'
import toast from 'react-hot-toast'
import { QueryClient } from '@tanstack/react-query'

function SortableCategoryItem({ 
  category, 
  isActive, 
  onClick, 
  onRename, 
  onDelete 
}: { 
  category: MenuCategory, 
  isActive: boolean,
  onClick: () => void,
  onRename: (id: string, newName: string) => void,
  onDelete: (id: string) => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: category.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(category.name)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)

  const handleSave = () => {
    if (editName.trim() && editName !== category.name) {
      onRename(category.id, editName.trim())
    } else {
      setEditName(category.name) // reset if empty
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setEditName(category.name)
      setIsEditing(false)
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-2 p-3 rounded-xl cursor-pointer transition-colors ${
        isActive ? 'bg-black text-white shadow-xl shadow-black/10' : 'hover:bg-gray-100 text-[#131b2e]'
      }`}
      onClick={(e) => {
        if (!isEditing && !showConfirmDelete) onClick()
      }}
    >
      <div 
        {...attributes} 
        {...listeners} 
        className={`cursor-grab active:cursor-grabbing p-1 rounded-md ${isActive ? 'hover:bg-white/20' : 'hover:bg-gray-200'} transition-opacity opacity-50 group-hover:opacity-100`}
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical size={16} />
      </div>

      <div className="flex-1 min-w-0 pr-2">
        {isEditing ? (
          <input
            autoFocus
            className={`w-full bg-transparent outline-none rounded px-1 -ml-1 text-sm font-semibold ${isActive ? 'text-white placeholder:text-gray-400' : 'text-[#131b2e]'}`}
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <div className="flex items-center gap-2">
            <span 
              className="text-sm font-bold truncate block w-full"
              onDoubleClick={(e) => {
                e.stopPropagation()
                setIsEditing(true)
              }}
            >
              {category.name}
            </span>
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="text-xs font-semibold opacity-60">
          {category.items.length}
        </div>
      )}

      {showConfirmDelete ? (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={(e) => { e.stopPropagation(); onDelete(category.id) }}
            className={`text-xs px-2 py-1 rounded bg-red-500 text-white font-bold`}
          >
            Yes
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); setShowConfirmDelete(false) }}
            className={`text-xs px-2 py-1 rounded ${isActive ? 'bg-white/20' : 'bg-gray-200'}`}
          >
            No
          </button>
        </div>
      ) : (
        <button 
          onClick={(e) => {
            e.stopPropagation()
            setShowConfirmDelete(true)
            setTimeout(() => setShowConfirmDelete(false), 3000)
          }}
          className={`opacity-0 group-hover:opacity-100 p-1.5 flex items-center justify-center rounded-lg transition-all ${isActive ? 'hover:bg-white/20' : 'hover:bg-gray-200'} text-red-500 hover:text-red-600`}
          title="Delete Category"
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  )
}

export default function CategoryList({ 
  categories, 
  activeCategoryId, 
  onSelectCategory,
  queryClient,
  isLoading = false
}: {
  categories: MenuCategory[],
  activeCategoryId: string | null,
  onSelectCategory: (id: string) => void,
  queryClient: QueryClient,
  isLoading?: boolean
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  if (isLoading && categories.length === 0) {
    return (
       <div className="flex flex-col gap-2">
         {[1,2,3,4].map(i => (
           <div key={i} className="h-12 w-full bg-gray-50 rounded-xl animate-pulse" />
         ))}
       </div>
    )
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    if (active.id !== over?.id) {
      const oldIndex = categories.findIndex((c) => c.id === active.id)
      const newIndex = categories.findIndex((c) => c.id === over?.id)
      
      const newArray = arrayMove(categories, oldIndex, newIndex)
      queryClient.setQueryData(['menu'], newArray)
      
      try {
        const payload = newArray.map((c, i) => ({ id: c.id, position: i }))
        await apiClient.put('/menu/categories/reorder', { categories: payload })
      } catch (e) {
        toast.error("Failed to reorder")
        queryClient.invalidateQueries({ queryKey: ['menu'] })
      }
    }
  }

  const handleRename = async (id: string, newName: string) => {
    queryClient.setQueryData(['menu'], (old: MenuCategory[]) => 
      old.map(c => c.id === id ? { ...c, name: newName } : c)
    )
    try {
      await apiClient.put(`/menu/categories/${id}`, { name: newName })
      toast.success("Category updated")
    } catch(e) {
      toast.error("Failed to update")
      queryClient.invalidateQueries({ queryKey: ['menu'] })
    }
  }

  const handleDelete = async (id: string) => {
    queryClient.setQueryData(['menu'], (old: MenuCategory[]) => old.filter(c => c.id !== id))
    try {
      await apiClient.delete(`/menu/categories/${id}`)
      toast.success("Category deleted")
      if (activeCategoryId === id) {
        onSelectCategory(categories[0]?.id || '')
      }
    } catch(e) {
      toast.error("Failed to delete")
      queryClient.invalidateQueries({ queryKey: ['menu'] })
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {categories.length === 0 && (
        <p className="text-[0.7rem] font-bold text-[#7c839b] px-4 py-8 italic text-center border-2 border-dashed border-[#f1f3f5] rounded-2xl">
          Create your first category!
        </p>
      )}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={categories.map(c => c.id)} strategy={verticalListSortingStrategy}>
          {categories.map((cat) => (
            <SortableCategoryItem 
              key={cat.id} 
              category={cat} 
              isActive={cat.id === activeCategoryId}
              onClick={() => onSelectCategory(cat.id)}
              onRename={handleRename}
              onDelete={handleDelete}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  )
}
