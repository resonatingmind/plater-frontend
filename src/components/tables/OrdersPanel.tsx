"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Clock, IndianRupee } from "lucide-react"

import apiClient from "@/services/apiClient"
import { useQuery } from '@tanstack/react-query'
import { Loader2 } from "lucide-react"

interface Order {
  id: string
  orderNumber?: string // Add optional handling
  items?: { name: string, quantity: number }[]
  status: 'NOT_ACCEPTED' | 'ACCEPTED' | 'PREPARING' | 'SERVED' | string
  totalAmount: number
  createdAt: string
  isPaid: boolean
}

interface OrdersPanelProps {
  isOpen: boolean
  onClose: () => void
  tableId: string
  tableName: string
}

export default function OrdersPanel({ isOpen, onClose, tableId, tableName }: OrdersPanelProps) {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders', tableId],
    queryFn: async () => {
      if (!tableId) return []
      const res = await apiClient.get(`/tables/${tableId}/orders`)
      return res.data
    },
    enabled: isOpen && !!tableId
  })

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />

          <motion.div
            initial={{ x: "100%", y: 0 }}
            animate={{ x: 0, y: 0 }}
            exit={{ x: "100%", y: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full md:w-[450px] bg-white z-[70] shadow-[-20px_0_60px_rgba(0,0,0,0.1)] flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-b border-[#f1f3f5]">
              <div>
                <p className="text-[0.65rem] font-bold tracking-[0.15em] text-[#7c839b] uppercase mb-1">
                  Active Table
                </p>
                <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl text-[#131b2e]">
                  {tableName}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-3 bg-[#f8f9fa] hover:bg-black hover:text-white rounded-2xl transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-[#131b2e] text-lg">Orders</h3>
                <span className="px-3 py-1 bg-black text-white text-[0.65rem] font-black rounded-full uppercase tracking-wider">
                  {orders.length} Active
                </span>
              </div>

              {isLoading ? (
                <div className="flex h-40 items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-[#7c839b]" />
                </div>
              ) : orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order: Order) => (
                    <div key={order.id} className="p-5 bg-white border border-[#f1f3f5] rounded-3xl hover:border-black/10 transition-all shadow-sm">
                      {/* Top Header: Order # and Time */}
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#f8f9fa]">
                        <span className="text-[0.75rem] font-black text-[#131b2e]">Order #{order.orderNumber || order.id.slice(-4)}</span>
                        <div className="flex items-center gap-1.5 text-[0.65rem] font-bold text-[#7c839b] uppercase">
                          <Clock size={12} />
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>

                      {/* Items List */}
                      <div className="space-y-2 mb-4">
                        {order.items?.map((item: any, idx: number) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span className="text-[#45464d] font-medium">{item.name}</span>
                            <span className="font-bold text-[#131b2e]">x{item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Footer: Status, Payment and Price */}
                      <div className="flex flex-col gap-3 pt-3 border-t border-[#f8f9fa]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            {/* State */}
                            <div className="flex items-center gap-1.5">
                              <div className={`w-2 h-2 rounded-full ${
                                order.status === 'NOT_ACCEPTED' ? 'bg-orange-500' :
                                order.status === 'PREPARING' ? 'bg-blue-500' :
                                order.status === 'SERVED' ? 'bg-green-500' : 'bg-gray-400'
                              }`}></div>
                              <span className="text-[0.7rem] font-black uppercase text-[#131b2e]">
                                {order.status.replace('_', ' ')}
                              </span>
                            </div>

                            {/* Payment Status */}
                            <div className={`px-2.5 py-1 rounded-lg text-[0.6rem] font-black uppercase ${
                              order.isPaid 
                                ? 'bg-green-50 text-green-600' 
                                : 'bg-red-50 text-red-600'
                            }`}>
                              {order.isPaid ? 'Paid' : 'Not Paid'}
                            </div>
                          </div>

                          {/* Price */}
                          <div className="flex items-center text-lg font-black text-[#131b2e]">
                            <IndianRupee size={16} strokeWidth={3} />
                            {order.totalAmount}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[200px] flex flex-col items-center justify-center text-center opacity-40">
                  <div className="w-16 h-16 bg-[#f1f3f5] rounded-full flex items-center justify-center mb-4 text-[#7c839b]">
                    <Clock size={24} />
                  </div>
                  <p className="text-sm font-bold text-[#7c839b]">No active orders</p>
                </div>
              )}
            </div>

            <div className="p-8 border-t border-[#f1f3f5] bg-[#f8f9fa]/30">
              <button 
                onClick={onClose}
                className="w-full py-4 bg-black text-white rounded-2xl text-[0.85rem] font-black uppercase tracking-wider hover:bg-[#131b2e] transition-all"
              >
                Close Panel
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
