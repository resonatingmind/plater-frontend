"use client";

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { OrdersKanban } from '@/components/dashboard/OrdersKanban';
import OrdersSkeleton from '@/components/dashboard/OrdersSkeleton';
import { ordersService } from '@/services/orders.service';
import { Order, OrderStatus } from '@/types/orders';
import { socket, connectSocket, disconnectSocket } from '@/lib/socket';
import apiClient from '@/services/apiClient';
import { toast } from 'react-hot-toast';
import { Bell, BellOff, RefreshCw, Inbox, Search, Plus } from 'lucide-react';
import { CreateOrderModal } from '@/components/dashboard/CreateOrderModal';

import { useQuery, useQueryClient } from '@tanstack/react-query';

export default function OrdersPage() {
  const queryClient = useQueryClient();
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Fetch restaurant and connect socket once
  useEffect(() => {
    const init = async () => {
      try {
        const response = await apiClient.get('/restaurant/me');
        const id = response.data.id;
        setRestaurantId(id);
        connectSocket(id);
      } catch (error) {
        toast.error('Failed to fetch restaurant info');
      }
    };
    init();
    return () => disconnectSocket();
  }, []);

  // Use React Query for orders
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => ordersService.getOrders(),
    staleTime: 60 * 1000, // Consider data fresh for 1 minute
  });

  // Socket synchronization
  useEffect(() => {
    if (!socket) return;

    socket.on('order:new', (newOrder: Order) => {
      queryClient.setQueryData(['orders'], (old: Order[] | undefined) => {
        if (!old) return [newOrder];
        return [newOrder, ...old];
      });
      toast.success(`New Order #${newOrder.orderNumber || '!!!'}`, {
        icon: '🔔',
        duration: 5000,
      });
    });

    socket.on('order:status_updated', (updatedOrder: Order) => {
      queryClient.setQueryData(['orders'], (old: Order[] | undefined) => {
        if (!old) return [updatedOrder];
        return old.map(o => o.id === updatedOrder.id ? updatedOrder : o);
      });
    });

    socket.on('order:payment_updated', (updatedOrder: Order) => {
      queryClient.setQueryData(['orders'], (old: Order[] | undefined) => {
        if (!old) return [updatedOrder];
        return old.map(o => o.id === updatedOrder.id ? updatedOrder : o);
      });
    });

    return () => {
      socket.off('order:new');
      socket.off('order:status_updated');
      socket.off('order:payment_updated');
    };
  }, [queryClient]);

  const handleStatusUpdate = async (id: string, status: OrderStatus) => {
    try {
      const updatedOrder = await ordersService.updateStatus(id, status);
      queryClient.setQueryData(['orders'], (old: Order[] | undefined) => {
        if (!old) return [updatedOrder];
        return old.map(o => o.id === id ? updatedOrder : o);
      });
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handlePaymentUpdate = async (id: string, isPaid: boolean) => {
    try {
      const updatedOrder = await ordersService.updatePayment(id, isPaid);
      queryClient.setQueryData(['orders'], (old: Order[] | undefined) => {
        if (!old) return [updatedOrder];
        return old.map(o => o.id === id ? updatedOrder : o);
      });
      toast.success('Payment status updated');
    } catch (error) {
      toast.error('Failed to update payment');
    }
  };

  const [isMuted, setIsMuted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const newOrdersCount = orders?.filter(o => o.status === 'NOT_ACCEPTED').length || 0;
  const isSyncing = isLoading || (queryClient.isFetching({ queryKey: ['orders'] }) > 0);

  useEffect(() => {
    if (audioRef.current) {
        if (newOrdersCount > 0 && !isMuted) {
            audioRef.current.loop = true;
            audioRef.current.play().catch(e => {
                console.log('Audio play failed, waiting for interaction:', e);
            });
        } else {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    }
  }, [newOrdersCount, isMuted]);

  // Filter orders based on search query
  const filteredOrders = (orders || []).filter(order => {
    const query = searchQuery.toLowerCase();
    return (
      order.orderNumber?.toLowerCase().includes(query) ||
      order.id.toLowerCase().includes(query) ||
      order.items.some(item => item.name.toLowerCase().includes(query)) ||
      order.table?.name.toLowerCase().includes(query)
    );
  });

  return (
    <div className="relative min-h-[calc(100vh-160px)]">
      {/* Audio element for notifications */}
      <audio 
        ref={audioRef} 
        src="https://assets.mixkit.co/active_storage/sfx/1110/1110-preview.mp3" 
        preload="auto"
      />

      <CreateOrderModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => queryClient.invalidateQueries({ queryKey: ['orders'] })}
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-black text-3xl md:text-4xl text-[#131b2e] tracking-tight mb-0 truncate flex items-center gap-3">
              Orders
            </h1>
            <div className={`w-3 h-3 rounded-full mt-1 ${isSyncing ? 'bg-blue-500 animate-bounce' : (newOrdersCount > 0 ? 'bg-orange-500 animate-pulse' : 'bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.4)]')}`} />
          </div>
          <p className="text-sm font-medium text-[#7c839b] truncate">
            {isSyncing ? 'Synchronizing live orders...' : (isMuted ? 'Notifications are currently muted' : 'Real-time kitchen management.')}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-black" size={18} />
                <input 
                    type="text"
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white rounded-2xl py-3.5 pl-12 pr-4 text-sm font-semibold outline-none border border-[#f1f3f5] focus:border-black/10 focus:bg-white transition-all shadow-sm"
                />
            </div>

            <button 
                onClick={() => queryClient.invalidateQueries({ queryKey: ['orders'] })}
                className="p-3.5 text-gray-400 hover:text-black hover:bg-white bg-white rounded-2xl border border-[#f1f3f5] shadow-sm transition-all hover:shadow-md"
                title="Refresh Orders"
            >
                <RefreshCw size={20} className={isSyncing ? 'animate-spin' : ''} />
            </button>

            <button 
              onClick={() => setIsMuted(!isMuted)}
              className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-[0.85rem] font-black uppercase tracking-wider transition-all active:scale-[0.98] shadow-xl ${
                isMuted 
                  ? 'bg-gray-100 text-gray-500 shadow-none grayscale' 
                  : (newOrdersCount > 0 ? 'bg-orange-500 text-white shadow-orange-500/20' : 'bg-black text-white shadow-black/10')
              }`}
              title={isMuted ? "Unmute Notifications" : "Mute Notifications"}
            >
                {isMuted ? <BellOff size={18} /> : <Bell size={18} />}
                <span className="hidden lg:inline">{isMuted ? 'Muted' : 'Live'}</span>
            </button>

            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-[0.85rem] font-black uppercase tracking-wider transition-all active:scale-[0.98] shadow-xl bg-black text-white shadow-black/10 hover:bg-[#131b2e]"
              title="Create New Order"
            >
                <Plus size={18} strokeWidth={3} />
                <span className="hidden lg:inline">Create Order</span>
            </button>
        </div>
      </div>

      <div className="flex-1 min-h-[600px]">
        <OrdersKanban 
          orders={filteredOrders}
          isLoading={isLoading}
          onStatusUpdate={handleStatusUpdate}
          onPaymentUpdate={handlePaymentUpdate}
        />
      </div>
    </div>
  );
}