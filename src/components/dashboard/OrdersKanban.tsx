"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Inbox, 
  ChefHat, 
  CheckCircle2, 
  Search,
  Filter,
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
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = orders.filter(order => 
    !searchQuery || 
    (order.orderNumber?.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (order.id.toLowerCase().includes(searchQuery.toLowerCase()))
  );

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

  const getOrdersByColumn = (statuses: OrderStatus[]) => {
    return filteredOrders.filter(order => statuses.includes(order.status));
  };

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
      {/* Top Controls */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 p-4">
        <div className="flex flex-col lg:flex-row gap-4 max-w-7xl mx-auto w-full">
          {/* Tablet & Mobile Tab Control */}
          <div className="flex lg:hidden bg-gray-100 p-1 rounded-xl">
            {columns.map(col => {
              const count = getOrdersByColumn(col.statuses).length;
              return (
                <button
                  key={col.type}
                  onClick={() => setActiveTab(col.type)}
                  className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all flex flex-col items-center gap-1 ${
                    activeTab === col.type ? 'bg-white shadow-sm text-black' : 'text-gray-500'
                  }`}
                >
                  <col.icon size={14} className={activeTab === col.type ? `text-${col.color}-600` : ''} />
                  <div className="flex items-center gap-1">
                    {col.title.split(' ')[0]}
                    {count > 0 && <span className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[8px]">{count}</span>}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-black" size={16} />
                <input 
                    type="text"
                    placeholder="Search order #..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black/5 focus:bg-white transition-all"
                />
            </div>
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
                <Filter size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Grid */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full max-w-7xl mx-auto w-full">
          {columns.map(col => {
            const isVisible = activeTab === col.type;
            const colOrders = getOrdersByColumn(col.statuses);

            return (
              <div 
                key={col.type} 
                className={`flex-col h-full ${isVisible ? 'flex' : 'hidden lg:flex'}`}
              >
                <div className="flex items-center justify-between mb-4 px-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg bg-${col.color}-50 flex items-center justify-center`}>
                        <col.icon size={18} className={`text-${col.color}-600`} />
                    </div>
                    <h2 className="text-sm font-black text-gray-900 tracking-tight">{col.title}</h2>
                    <span className="text-[10px] font-bold py-0.5 px-2 bg-gray-100 text-gray-600 rounded-full">{colOrders.length}</span>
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
