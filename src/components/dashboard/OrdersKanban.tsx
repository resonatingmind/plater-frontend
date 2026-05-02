"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Inbox, 
  ChefHat, 
  CheckCircle2, 
  History,
  LayoutGrid,
  CreditCard,
  Bell
} from 'lucide-react';
import { Order, OrderStatus } from '@/types/orders';
import { OrderCard } from './OrderCard';

interface OrdersKanbanProps {
  orders: Order[];
  onStatusUpdate: (id: string, status: OrderStatus) => Promise<void>;
  onPaymentUpdate: (id: string, isPaid: boolean) => Promise<void>;
  isLoading: boolean;
}

type ColumnType = 'NEW' | 'PREPARING' | 'SERVED';

export const OrdersKanban: React.FC<OrdersKanbanProps> = ({ 
  orders, 
  onStatusUpdate, 
  onPaymentUpdate,
  isLoading 
}) => {
  const [activeTab, setActiveTab] = useState<ColumnType>('NEW');
  const getOrdersByColumn = (statuses: OrderStatus[]) => {
    return orders.filter(order => statuses.includes(order.status));
  };

  const columns: { type: ColumnType; title: string; icon: any; color: string; statuses: OrderStatus[] }[] = [
    { 
      type: 'NEW', 
      title: 'New Orders', 
      icon: Inbox, 
      color: 'blue', 
      statuses: ['NOT_ACCEPTED'] 
    },
    { 
      type: 'PREPARING', 
      title: 'Preparing', 
      icon: ChefHat, 
      color: 'orange', 
      statuses: ['ACCEPTED', 'PREPARING'] 
    },
    { 
      type: 'SERVED', 
      title: 'Served', 
      icon: CheckCircle2, 
      color: 'green', 
      statuses: ['SERVED'] 
    },
  ];



  const SkeletonCard = () => (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-4 animate-pulse">
      <div className="flex justify-between mb-3">
        <div className="space-y-2">
          <div className="h-4 w-12 bg-gray-100 rounded" />
          <div className="h-3 w-20 bg-gray-50 rounded" />
        </div>
        <div className="h-4 w-16 bg-gray-100 rounded" />
      </div>
      <div className="h-4 w-full bg-gray-50 rounded mt-4" />
    </div>
  );

  const EmptyState = ({ type }: { type: ColumnType }) => {
    const content = {
      NEW: { title: 'No new orders yet', subtitle: 'New orders will appear here automatically.' },
      PREPARING: { title: 'Nothing is cooking', subtitle: 'Accept a new order to start preparing.' },
      SERVED: { title: 'All caught up 🎉', subtitle: 'Orders marked as served will grow this list.' },
    }[type];

    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          {type === 'NEW' ? <Inbox className="text-gray-300" /> : type === 'PREPARING' ? <ChefHat className="text-gray-300" /> : <CheckCircle2 className="text-gray-300" />}
        </div>
        <h3 className="text-sm font-bold text-gray-900 mb-1">{content.title}</h3>
        <p className="text-xs text-gray-500 font-medium max-w-[200px]">{content.subtitle}</p>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fa]">
      {/* Mobile Column Switcher - Simplified */}
      <div className="lg:hidden mb-6">
        <div className="flex bg-white/50 backdrop-blur-sm border border-[#f1f3f5] p-1.5 rounded-2xl shadow-sm">
          {columns.map(col => {
            const count = getOrdersByColumn(col.statuses).length;
            return (
              <button
                key={col.type}
                onClick={() => setActiveTab(col.type)}
                className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 ${
                  activeTab === col.type ? 'bg-white shadow-xl shadow-black/5 text-black' : 'text-[#7c839b]'
                }`}
              >
                <col.icon size={14} strokeWidth={3} className={activeTab === col.type ? `text-black` : ''} />
                <span className="text-[9px] sm:text-[10px]">{col.title.split(' ')[0]}</span>
                {count > 0 && <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[8px] font-bold">{count}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Kanban Grid */}
      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full max-w-7xl mx-auto w-full">
          {columns.map(col => {
            const isVisible = activeTab === col.type;
            const colOrders = getOrdersByColumn(col.statuses);

            return (
              <div 
                key={col.type} 
                className={`flex-col h-full bg-[#fbfbfb]/80 rounded-[2.5rem] p-5 border border-[#f1f3f5] transition-all duration-300 ${isVisible ? 'flex' : 'hidden lg:flex'}`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between mb-8 px-2 pt-1">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-[#f1f3f5] flex items-center justify-center">
                        <col.icon size={22} className="text-[#131b2e]" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h2 className="text-[13px] font-black text-[#131b2e] tracking-tight uppercase tracking-widest">{col.title}</h2>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${colOrders.length > 0 ? (col.type === 'NEW' ? 'bg-blue-500' : col.type === 'PREPARING' ? 'bg-orange-500' : 'bg-green-500') : 'bg-gray-300'}`} />
                        <span className="text-[10px] font-black text-[#7c839b] uppercase tracking-tighter">{colOrders.length} {colOrders.length === 1 ? 'order' : 'orders'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {isLoading ? (
                    [1, 2, 3].map(i => <SkeletonCard key={i} />)
                  ) : colOrders.length > 0 ? (
                    <AnimatePresence mode="popLayout">
                      {colOrders.map(order => (
                        <OrderCard 
                          key={order.id} 
                          order={order}
                          onStatusUpdate={onStatusUpdate}
                          onPaymentUpdate={onPaymentUpdate}
                        />
                      ))}
                    </AnimatePresence>
                  ) : (
                    <EmptyState type={col.type} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}</style>
    </div>
  );
};
