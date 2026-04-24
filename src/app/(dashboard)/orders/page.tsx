"use client";

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { OrdersKanban } from '@/components/dashboard/OrdersKanban';
import { ordersService } from '@/services/orders.service';
import { Order, OrderStatus } from '@/types/orders';
import { socket, connectSocket, disconnectSocket } from '@/lib/socket';
import apiClient from '@/services/apiClient';
import { toast } from 'react-hot-toast';
import { Bell, BellOff, RefreshCw, Inbox } from 'lucide-react';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const fetchRestaurant = useCallback(async () => {
    try {
      const response = await apiClient.get('/restaurant/me');
      setRestaurantId(response.data.id);
      return response.data.id;
    } catch (error) {
      toast.error('Failed to fetch restaurant info');
      return null;
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await ordersService.getOrders();
      setOrders(data);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      const id = await fetchRestaurant();
      if (id) {
        connectSocket(id);
        await fetchOrders();
      }
    };

    init();

    return () => {
      disconnectSocket();
    };
  }, [fetchRestaurant, fetchOrders]);


  useEffect(() => {
    if (!socket) return;

    socket.on('order:new', (newOrder: Order) => {
      setOrders(prev => [newOrder, ...prev]);
      toast.success(`New Order #${newOrder.orderNumber || '!!!'}`, {
        icon: '🔔',
        duration: 5000,
      });
    });

    socket.on('order:status_updated', (updatedOrder: Order) => {
      setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
    });

    socket.on('order:payment_updated', (updatedOrder: Order) => {
      setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
    });

    return () => {
      socket.off('order:new');
      socket.off('order:status_updated');
      socket.off('order:payment_updated');
    };
  }, []);

  const handleStatusUpdate = async (id: string, status: OrderStatus) => {
    try {
      const updatedOrder = await ordersService.updateStatus(id, status);
      setOrders(prev => prev.map(o => o.id === id ? updatedOrder : o));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handlePaymentUpdate = async (id: string, isPaid: boolean) => {
    try {
      const updatedOrder = await ordersService.updatePayment(id, isPaid);
      setOrders(prev => prev.map(o => o.id === id ? updatedOrder : o));
      toast.success('Payment status updated');
    } catch (error) {
      toast.error('Failed to update payment');
    }
  };

  const [isMuted, setIsMuted] = useState(false);
  const newOrdersCount = orders.filter(o => o.status === 'NOT_ACCEPTED').length;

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

  return (
    <div className="h-[calc(100vh-64px)] overflow-hidden flex flex-col">
      {/* Audio element for notifications */}
      <audio 
        ref={audioRef} 
        src="https://assets.mixkit.co/active_storage/sfx/1110/1110-preview.mp3" 
        preload="auto"
      />

      <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-100">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            Order Management
            <div className={`w-2 h-2 rounded-full ${newOrdersCount > 0 ? 'bg-orange-500 animate-pulse' : 'bg-green-500'}`} />
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-0.5">Real-time order tracking & processing</p>
        </div>

        <div className="flex items-center gap-2">
            <button 
                onClick={fetchOrders}
                className="p-2 text-gray-400 hover:text-black hover:bg-gray-50 rounded-xl transition-all"
                title="Refresh Orders"
            >
                <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
            </button>
            <div className="h-6 w-[1px] bg-gray-100 mx-2" />
            <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{isMuted ? 'System (Muted)' : 'Live System'}</p>
                    <p className={`text-xs font-bold ${newOrdersCount > 0 && !isMuted ? 'text-orange-600' : 'text-gray-900'}`}>
                        {newOrdersCount > 0 ? `${newOrdersCount} New` : 'Active'}
                    </p>
                </div>
                <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95 ${
                    isMuted 
                      ? 'bg-gray-300' 
                      : (newOrdersCount > 0 ? 'bg-orange-500 shadow-lg shadow-orange-200 animate-bounce' : 'bg-black')
                  }`}
                  title={isMuted ? "Unmute Notifications" : "Mute Notifications"}
                >
                    {isMuted ? <BellOff size={20} /> : (newOrdersCount > 0 ? <Inbox size={20} /> : <Bell size={20} />)}
                </button>
            </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <OrdersKanban 
          orders={orders}
          isLoading={isLoading}
          onStatusUpdate={handleStatusUpdate}
          onPaymentUpdate={handlePaymentUpdate}
        />
      </div>
    </div>
  );
}