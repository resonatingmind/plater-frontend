"use client"

import { useState, useRef, useEffect, useMemo } from 'react'
import Image from 'next/image'
import { X, Upload, ImageIcon, Loader2, Trash2, Link as LinkIcon } from 'lucide-react'
import { MenuItem } from './MenuManagementUI'
import apiClient from '@/services/apiClient'
import toast from 'react-hot-toast'
import { useMutation, QueryClient } from '@tanstack/react-query'

interface MenuItemModalProps {
  isOpen: boolean
  onClose: () => void
  item?: MenuItem // Optional for create mode
  categoryId?: string // Required for create mode
  queryClient: QueryClient
}

export default function MenuItemModal({ isOpen, onClose, item, categoryId, queryClient }: MenuItemModalProps) {
  const isCreateMode = !item
  
  const [formData, setFormData] = useState({
    name: item?.name || '',
    price: item?.price.toString() || '',
    description: item?.description || '',
    foodType: item?.foodType || 'VEG',
    isAvailable: item?.isAvailable ?? true,
    imageUrl: item?.imageUrl || '' // This will track the uploaded or current image
  })
  
  const [manualUrl, setManualUrl] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Determine which image to show and save
  // Priority: 1. Current formData.imageUrl (uploaded/existing) 2. manualUrl
  const effectiveImageUrl = useMemo(() => {
    return formData.imageUrl || manualUrl
  }, [formData.imageUrl, manualUrl])

  // Sync with item prop if it changes while open
  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        price: item.price.toString(),
        description: item.description || '',
        foodType: item.foodType,
        isAvailable: item.isAvailable,
        imageUrl: item.imageUrl || ''
      })
      setManualUrl('')
    } else if (isOpen) {
      setFormData({
        name: '',
        price: '',
        description: '',
        foodType: 'VEG',
        isAvailable: true,
        imageUrl: ''
      })
      setManualUrl('')
    }
  }, [item, isOpen])

  const mutation = useMutation({
    mutationFn: async (payload: any) => {
      if (isCreateMode) {
        return apiClient.post('/menu/items', payload)
      } else {
        return apiClient.put(`/menu/items/${item.id}`, payload)
      }
    },
    onSuccess: () => {
      toast.success(isCreateMode ? 'Item added' : 'Item updated')
      queryClient.invalidateQueries({ queryKey: ['menu'] })
      onClose()
    },
    onError: () => {
      toast.error(isCreateMode ? 'Failed to add item' : 'Failed to update item')
    }
  })

  const handleSubmit = async () => {
    if (!formData.name.trim() || !formData.price) {
      toast.error('Please enter name and price')
      return
    }

    const payload = {
      ...formData,
      imageUrl: effectiveImageUrl,
      price: parseFloat(formData.price),
      categoryId: item?.categoryId || categoryId
    }
    
    mutation.mutate(payload)
  }

  const uploadMutation = useMutation({
    mutationFn: async (fileFormData: FormData) => {
      const res = await apiClient.post('/upload/image?folder=menu-items', fileFormData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      return res.data.url
    },
    onSuccess: async (url: string) => {
      setFormData(prev => ({ ...prev, imageUrl: url }))
      
      // Auto-save image if in edit mode
      if (item?.id) {
        await apiClient.put(`/menu/items/${item.id}`, { imageUrl: url })
        queryClient.invalidateQueries({ queryKey: ['menu'] })
        toast.success('Image uploaded and saved')
      }
    },
    onError: () => {
      toast.error('Failed to upload image')
    }
  })

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const fileFormData = new FormData()
    fileFormData.append('image', file)
    uploadMutation.mutate(fileFormData)
  }

  const handleClearImage = () => {
    setFormData(prev => ({ ...prev, imageUrl: '' }))
    setManualUrl('')
  }

  const isSaving = mutation.isPending
  const isUploading = uploadMutation.isPending

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 pb-0 flex items-center justify-between">
          <h2 className="text-2xl font-black text-[#131b2e]">
            {isCreateMode ? 'Add New Item' : 'Edit Item'}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Image Upload Section */}
          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-gray-400">Item Image</label>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-6">
                 {/* Preview Box */}
                <div className="relative w-32 h-32 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 overflow-hidden group shrink-0">
                  {effectiveImageUrl ? (
                    <>
                      <Image 
                        src={effectiveImageUrl} 
                        alt="Preview"
                        fill
                        unoptimized={true}
                        className="object-cover" 
                      />
                      <button 
                        onClick={handleClearImage}
                        className="absolute top-1 right-1 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <Trash2 size={14} />
                      </button>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-gray-400">
                      <ImageIcon size={24} strokeWidth={1} />
                      <span className="text-[10px] font-bold">REQUIRED</span>
                    </div>
                  )}
                  {isUploading && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                      <Loader2 className="w-6 h-6 animate-spin text-black" />
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-3">
                  <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
                    Upload a high-quality photo or paste a direct image link below. Uploaded images take priority.
                  </p>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageUpload} 
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-xl text-xs font-bold hover:bg-[#131b2e] transition-all disabled:opacity-50 shadow-md active:scale-95"
                  >
                    <Upload size={14} />
                    {isUploading ? 'Uploading...' : 'Upload Image'}
                  </button>
                </div>
              </div>

              {/* Manual URL Input */}
              <div className="relative">
                 <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                   <LinkIcon size={14} />
                 </div>
                 <input 
                  className={`w-full bg-[#f8f9fa] rounded-xl pl-10 pr-4 py-3 text-xs font-bold text-[#131b2e] outline-none border border-transparent focus:border-black/10 focus:bg-white transition-all shadow-sm ${formData.imageUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
                  value={manualUrl}
                  onChange={e => setManualUrl(e.target.value)}
                  placeholder="Or paste image URL directly..."
                  disabled={!!formData.imageUrl}
                  title={formData.imageUrl ? "Uploaded image takes priority. Clear it to use a manual URL." : ""}
                />
                {formData.imageUrl && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black uppercase text-green-600 bg-green-50 px-1.5 py-0.5 rounded">Active Upload</span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Item Name</label>
              <input 
                className="w-full bg-[#f8f9fa] rounded-xl px-4 py-3 text-sm font-bold text-[#131b2e] outline-none border border-transparent focus:border-black/10 focus:bg-white transition-all shadow-sm"
                value={formData.name}
                onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Classic Margherita Pizza"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Price (₹)</label>
              <input 
                type="number"
                className="w-full bg-[#f8f9fa] rounded-xl px-4 py-3 text-sm font-bold text-gray-700 outline-none border border-transparent focus:border-black/10 focus:bg-white transition-all shadow-sm"
                value={formData.price}
                onChange={e => setFormData(p => ({ ...p, price: e.target.value }))}
                placeholder="299"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Type</label>
              <select 
                className="w-full bg-[#f8f9fa] rounded-xl px-4 py-3 text-sm font-bold text-[#131b2e] outline-none border border-transparent focus:border-black/10 focus:bg-white transition-all shadow-sm appearance-none"
                value={formData.foodType}
                onChange={e => setFormData(p => ({ ...p, foodType: e.target.value as any }))}
              >
                <option value="VEG">Vegetarian</option>
                <option value="NON_VEG">Non-Veg</option>
              </select>
            </div>

            <div className="col-span-2 space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-gray-400">Description</label>
              <textarea 
                className="w-full bg-[#f8f9fa] rounded-2xl px-4 py-3 text-sm font-medium text-gray-600 outline-none border border-transparent focus:border-black/10 focus:bg-white transition-all shadow-sm min-h-[100px] resize-none"
                value={formData.description}
                onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                placeholder="Tell your customers what makes this dish special..."
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 pt-2 bg-gray-50 flex items-center gap-3">
          <button 
            onClick={onClose}
            className="flex-1 px-6 py-4 bg-white border border-[#eaeaea] text-gray-600 rounded-2xl text-sm font-bold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSaving || isUploading}
            className="flex-[2] px-6 py-4 bg-black text-white rounded-2xl text-sm font-bold hover:bg-[#131b2e] transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSaving && <Loader2 className="w-4 h-4 animate-spin text-white" />}
            {isCreateMode ? 'Add Item' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
