"use client"

import { useState } from 'react'
import { X, Loader2 } from 'lucide-react'
import apiClient from '@/services/apiClient'
import toast from 'react-hot-toast'
import { useMutation, QueryClient } from '@tanstack/react-query'

interface AddCategoryModalProps {
  isOpen: boolean
  onClose: () => void
  queryClient: QueryClient
}

export default function AddCategoryModal({ isOpen, onClose, queryClient }: AddCategoryModalProps) {
  const [name, setName] = useState('')

  const mutation = useMutation({
    mutationFn: async (name: string) => {
      return apiClient.post('/menu/categories', { name: name.trim() })
    },
    onSuccess: () => {
      toast.success('Category added')
      queryClient.invalidateQueries({ queryKey: ['menu'] })
      setName('')
      onClose()
    },
    onError: () => {
      toast.error('Failed to add category')
    }
  })

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error('Please enter a category name')
      return
    }
    mutation.mutate(name)
  }

  const isSaving = mutation.isPending

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 pb-0 flex items-center justify-between">
          <h2 className="text-2xl font-black text-[#131b2e]">New Category</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">Category Name</label>
            <input 
              autoFocus
              className="w-full bg-[#f8f9fa] rounded-xl px-4 py-3 text-sm font-bold text-[#131b2e] outline-none border border-transparent focus:border-black/10 focus:bg-white transition-all shadow-sm"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="e.g. Main Course, Desserts"
            />
          </div>
          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            Categories help organize your menu and make it easier for customers to find what they want.
          </p>
        </div>

        <div className="p-6 pt-2 bg-gray-50 flex items-center gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-6 py-4 bg-white border border-[#eaeaea] text-gray-600 rounded-2xl text-sm font-bold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSaving}
            className="flex-[2] px-6 py-4 bg-black text-white rounded-2xl text-sm font-bold hover:bg-[#131b2e] transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSaving && <Loader2 className="w-4 h-4 animate-spin text-white" />}
            Create Category
          </button>
        </div>
      </div>
    </div>
  )
}
