"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Plus, Hash } from "lucide-react"
import { useState, useEffect } from "react"

interface AddTableModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (name: string) => void
  defaultName: string
  isLoading?: boolean
}

export default function AddTableModal({ isOpen, onClose, onAdd, defaultName, isLoading }: AddTableModalProps) {
  const [name, setName] = useState(defaultName)

  useEffect(() => {
    if (isOpen) {
      setName(defaultName)
    }
  }, [isOpen, defaultName])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAdd(name)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100]"
          />
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-[400px] rounded-[3rem] shadow-[0_32px_64px_rgba(0,0,0,0.2)] overflow-hidden"
            >
              <div className="p-8 pb-4 flex items-center justify-between">
                <div>
                  <p className="text-[0.65rem] font-bold tracking-[0.15em] text-[#7c839b] uppercase mb-1">
                    Setup New
                  </p>
                  <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl text-[#131b2e]">
                    Add Table
                  </h2>
                </div>
                <button 
                  onClick={onClose}
                  className="p-3 bg-[#f8f9fa] hover:bg-black hover:text-white rounded-2xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8">
                <div className="mb-8">
                  <label htmlFor="tableName" className="block text-[0.65rem] font-black uppercase tracking-[0.1em] text-[#7c839b] mb-3 ml-1">
                    Table Name / Number
                  </label>
                  <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#7c839b] group-focus-within:text-black transition-colors">
                      <Hash size={18} />
                    </div>
                    <input
                      id="tableName"
                      type="text"
                      autoFocus
                      disabled={isLoading}
                      placeholder="e.g., Table 5"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-14 pr-6 py-5 bg-[#f8f9fa] border-2 border-[#f1f3f5] rounded-3xl outline-none focus:border-black/10 focus:bg-white transition-all text-sm font-bold text-[#131b2e] placeholder:text-[#7c839b]/50 shadow-sm disabled:opacity-50"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !name.trim()}
                  className="w-full flex items-center justify-center gap-3 px-6 py-5 bg-black text-white rounded-3xl text-[0.85rem] font-black uppercase tracking-[0.1em] hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-xl shadow-black/10 disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <Plus size={18} strokeWidth={3} />
                  )}
                  {isLoading ? 'Creating...' : 'Create Table'}
                </button>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
