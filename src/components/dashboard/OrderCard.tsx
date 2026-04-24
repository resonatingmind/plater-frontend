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
  const [isExpanded, setIsExpanded] = useState(false);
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
            className="flex-1 bg-black text-white py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-sm"
          >
            {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Check size={18} />}
            Accept Order
          </button>
        );
      case 'ACCEPTED':
      case 'PREPARING':
        return (
          <button
            onClick={() => handleAction('SERVED')}
            disabled={isLoading}
            className="flex-1 bg-green-600 text-white py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-green-700 disabled:opacity-50 transition-all shadow-sm"
          >
            {isLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <HandPlatter size={18} />}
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
      className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden mb-4"
    >
      {/* Header (Always Visible) */}
      <div 
        className="p-4 cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex justify-between items-start mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-bold text-gray-900">#{order.orderNumber || order.id.slice(0, 4)}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                order.table ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
              }`}>
                {order.table?.name || 'Direct Order'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Clock size={12} />
              {timeAgo}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-gray-900 flex items-center justify-end">
              <IndianRupee size={12} className="mr-0.5" />
              {order.totalAmount}
            </div>
            <div className={`text-[10px] font-medium flex items-center justify-end gap-1 ${order.isPaid ? 'text-green-600' : 'text-orange-600'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-orange-500'}`} />
              {order.isPaid ? 'Paid' : 'Pay at Counter'}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
          <span className="text-xs text-gray-600 font-medium">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</span>
          {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
        </div>
      </div>

      {/* Expanded View */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-50 bg-gray-50/30"
          >
            <div className="p-4 space-y-3">
              <div className="space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start text-sm">
                    <div className="flex gap-2">
                      <span className="font-bold text-gray-700 min-w-[20px]">{item.quantity}x</span>
                      <div>
                        <div className="font-semibold text-gray-900">{item.name}</div>
                        {item.notes && <div className="text-xs text-gray-500 italic mt-1 font-medium">Note: {item.notes}</div>}
                      </div>
                    </div>
                    <div className="text-gray-600 font-medium">₹{item.price * item.quantity}</div>
                  </div>
                ))}
              </div>

              {order.specialInstructions && (
                <div className="bg-orange-50 border border-orange-100 p-3 rounded-xl">
                  <div className="text-[10px] text-orange-600 font-bold uppercase tracking-wider mb-1">Special Instructions</div>
                  <p className="text-xs text-orange-900 font-medium">{order.specialInstructions}</p>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                {getStatusButton()}
                {!order.isPaid && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePayment();
                    }}
                    disabled={isLoading}
                    className="flex-1 border border-gray-200 bg-white text-gray-700 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-50 disabled:opacity-50 transition-all"
                  >
                    {isLoading ? <div className="w-4 h-4 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" /> : <IndianRupee size={16} />}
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
