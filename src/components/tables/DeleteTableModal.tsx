"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Trash2, AlertTriangle } from "lucide-react"

interface DeleteTableModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  tableName: string
  isLoading?: boolean
}

export default function DeleteTableModal({ isOpen, onClose, onConfirm, tableName, isLoading }: DeleteTableModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-[120]"
          />
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-[400px] rounded-[3rem] shadow-[0_32px_64px_rgba(0,0,0,0.2)] overflow-hidden"
            >
              <div className="p-8 pb-4 flex items-center justify-between">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600">
                  <AlertTriangle size={24} />
                </div>
                <button 
                  onClick={onClose}
                  className="p-3 bg-[#f8f9fa] hover:bg-black hover:text-white rounded-2xl transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 pt-4">
                <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl text-[#131b2e] mb-2">
                  Delete {tableName}?
                </h2>
                <p className="text-sm font-medium text-[#7c839b] leading-relaxed mb-8">
                  This action cannot be undone. All active sessions and QR codes associated with this table will be permanently deactivated.
                </p>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={onConfirm}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-3 px-6 py-5 bg-red-600 text-white rounded-2xl text-[0.85rem] font-black uppercase tracking-[0.1em] hover:bg-red-700 transition-all active:scale-[0.98] shadow-xl shadow-red-600/10 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <Trash2 size={18} />
                    )}
                    {isLoading ? 'Deleting...' : 'Confirm Delete'}
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full px-6 py-5 bg-[#f8f9fa] text-[#131b2e] rounded-2xl text-[0.85rem] font-bold uppercase tracking-[0.1em] hover:bg-[#edeeef] transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
