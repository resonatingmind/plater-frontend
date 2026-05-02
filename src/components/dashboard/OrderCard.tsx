"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  ChefHat, 
  HandPlatter,
  Check,
  X,
  IndianRupee
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Order, OrderStatus } from '@/types/orders';

interface OrderCardProps {
  order: Order;
  onStatusUpdate: (id: string, status: OrderStatus) => Promise<void>;
  onPaymentUpdate: (id: string, isPaid: boolean) => Promise<void>;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onStatusUpdate, onPaymentUpdate }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleAction = async (status: OrderStatus) => {
    setIsLoading(true);
    try {
      await onStatusUpdate(order.id, status);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      await onPaymentUpdate(order.id, !order.isPaid);
    } finally {
      setIsLoading(false);
    }
  };

  const timeAgo = formatDistanceToNow(new Date(order.createdAt), { addSuffix: true });

  const getStatusButton = () => {
    switch (order.status) {
      case 'NOT_ACCEPTED':
        return (
          <button
            onClick={() => handleAction('ACCEPTED')}
            disabled={isLoading}
            className="flex-[2] bg-black text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#131b2e] disabled:opacity-50 transition-all shadow-xl shadow-black/10 active:scale-95"
          >
            {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={18} strokeWidth={3} />}
            Accept Order
          </button>
        );
      case 'ACCEPTED':
      case 'PREPARING':
        return (
          <button
            onClick={() => handleAction('SERVED')}
            disabled={isLoading}
            className="flex-[2] bg-green-600 text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-green-700 disabled:opacity-50 transition-all shadow-xl shadow-green-600/10 active:scale-95"
          >
            {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <HandPlatter size={18} strokeWidth={2.5} />}
            Mark as Served
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-[#f1f3f5] rounded-[1.5rem] shadow-sm hover:shadow-md transition-all overflow-hidden mb-4 group"
    >
      {/* Header (Always Visible) */}
      <div 
        className="p-5 cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="text-sm font-black text-[#131b2e]">#{order.orderNumber || order.id.slice(0, 4)}</span>
              <span className={`text-[9px] px-2 py-0.5 rounded-md font-black uppercase tracking-wider ${
                order.table ? 'bg-orange-50 text-[#904d00]' : 'bg-blue-50 text-blue-700'
              }`}>
                {order.table?.name || 'Direct Order'}
              </span>
              <span className={`text-[9px] px-2 py-0.5 rounded-md font-black uppercase tracking-wider ${
                order.paymentMethod === 'UPI' ? 'bg-purple-50 text-purple-700' : 'bg-gray-50 text-gray-700'
              }`}>
                {order.paymentMethod || 'CASH'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#7c839b] uppercase tracking-wide">
              <Clock size={12} strokeWidth={2.5} />
              {timeAgo}
            </div>
          </div>
          <div className="text-right">
            <div className="text-base font-black text-[#131b2e] flex items-center justify-end">
              <span className="text-xs font-bold mr-0.5 text-gray-400">₹</span>
              {order.totalAmount}
            </div>
            <div className={`text-[10px] font-black flex items-center justify-end gap-1.5 uppercase tracking-tight mt-0.5 ${order.isPaid ? 'text-green-600' : 'text-orange-600'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${order.isPaid ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]'}`} />
              {order.isPaid ? 'Paid' : 'Unpaid'}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#f1f3f5]">
          <span className="text-[11px] text-[#7c839b] font-black uppercase tracking-wider">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</span>
          <div className={`p-1 rounded-lg bg-gray-50 text-[#7c839b] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
            <ChevronDown size={14} strokeWidth={3} />
          </div>
        </div>
      </div>

      {/* Expanded View */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-[#f1f3f5] bg-[#fafafa]/30"
          >
            <div className="p-5 space-y-4">
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[13px] group/item">
                    <div className="flex gap-3">
                      <span className="font-extrabold text-[#131b2e] min-w-[20px] ring-1 ring-[#f1f3f5] bg-white rounded-md flex items-center justify-center h-6 w-6 text-[10px]">{item.quantity}x</span>
                      <div>
                        <div className="font-bold text-[#131b2e]">{item.name}</div>
                        {item.notes && <div className="text-[11px] text-[#7c839b] italic mt-1 font-medium bg-white/50 p-2 rounded-lg border border-dashed border-[#f1f3f5]">Note: {item.notes}</div>}
                      </div>
                    </div>
                    <div className="text-[#131b2e] font-black">₹{item.price * item.quantity}</div>
                  </div>
                ))}
              </div>

              {order.specialInstructions && (
                <div className="bg-[#fff4ec] border border-[#ffdcc3] p-4 rounded-2xl">
                  <div className="text-[10px] text-[#904d00] font-black uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#904d00]" />
                    Special Instructions
                  </div>
                  <p className="text-[12px] text-[#6e3900] font-medium leading-relaxed">{order.specialInstructions}</p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                {getStatusButton()}
                {!order.isPaid && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePayment();
                    }}
                    disabled={isLoading}
                    className="flex-1 border border-[#f1f3f5] bg-white text-[#131b2e] py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-gray-50 disabled:opacity-50 transition-all shadow-sm active:scale-95"
                  >
                    {isLoading ? <div className="w-4 h-4 border-2 border-gray-300 border-t-black rounded-full animate-spin" /> : <IndianRupee size={14} strokeWidth={3} />}
                    Paid
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
