"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import apiClient from "@/services/apiClient";
import { useCartStore } from "@/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { format } from "date-fns";

import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { Navbar } from "@/components/menu/Navbar";

const STATUS_STEPS = ["NOT_ACCEPTED", "ACCEPTED", "PREPARING", "SERVED"];

const STEP_DETAILS: Record<string, { label: string; icon: string; description: string }> = {
  NOT_ACCEPTED: {
    label: "Order Placed",
    icon: "receipt_long",
    description: "Waiting for the restaurant to confirm your order"
  },
  ACCEPTED: {
    label: "Confirmed",
    icon: "thumb_up",
    description: "Restaurant has accepted your order and it's in queue"
  },
  PREPARING: {
    label: "Preparing",
    icon: "cooking",
    description: "Chef is working their magic on your meal"
  },
  SERVED: {
    label: "Served",
    icon: "restaurant",
    description: "Your order has been served! Enjoy your meal"
  }
};

export default function OrderTrackingClient() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.orderId as string;
  const { restaurantId: storeResId, restaurantSlug: storeSlug, restaurantName: storeName } = useCartStore(); 
  
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());
  const prevStatusRef = useRef<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000); // Update every 30s
    return () => clearInterval(timer);
  }, []);

  const fetchOrder = async () => {
    try {
      const res = await apiClient.get(`/guest/order/${orderId}`);
      if (res.data.data) {
        setOrder(res.data.data);
        
        // Celebrate when order is served
        if (res.data.data.status === "SERVED" && prevStatusRef.current !== "SERVED") {
          celebrateDelivery();
        }
        prevStatusRef.current = res.data.data.status;
      }
    } catch (err) {
      setError("Failed to load order details");
    } finally {
      setLoading(false);
    }
  };

  const celebrateDelivery = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 8000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fcfcfc] flex flex-col">
        <Navbar showBackButton />
        <div className="w-full max-w-3xl mx-auto p-5 pt-6 space-y-8">
          {/* Header Skeleton */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl skeleton-shimmer" />
              <div className="space-y-2">
                <div className="h-4 w-32 rounded-md skeleton-shimmer" />
                <div className="h-3 w-20 rounded-md skeleton-shimmer" />
              </div>
            </div>
            <div className="space-y-2 flex flex-col items-end">
              <div className="h-3 w-12 rounded-md skeleton-shimmer" />
              <div className="h-5 w-16 rounded-md skeleton-shimmer" />
            </div>
          </div>

          {/* Status Card Skeleton */}
          <div className="h-48 bg-black rounded-[2rem] shadow-lg px-7 py-8 space-y-4 relative overflow-hidden">
             <div className="relative z-10 space-y-4">
                <div className="h-4 w-24 rounded-full skeleton-shimmer-dark" />
                <div className="h-8 w-48 rounded-lg skeleton-shimmer-dark" />
                <div className="h-4 w-32 rounded-lg skeleton-shimmer-dark" />
                <div className="h-2 w-full rounded-full mt-8 skeleton-shimmer-dark" />
             </div>
          </div>

          {/* Stepper Skeleton */}
          <div className="bg-white p-7 rounded-3xl border border-zinc-100 space-y-10">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-6">
                <div className="w-8 h-8 rounded-full skeleton-shimmer flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-24 rounded-md skeleton-shimmer" />
                  {i === 1 && <div className="h-3 w-full rounded-md skeleton-shimmer opacity-30" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-[100dvh] bg-white flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-red-100"
        >
          <span className="material-symbols-outlined text-5xl text-red-500">error</span>
        </motion.div>
        <h2 className="font-[family-name:var(--font-manrope)] font-black text-2xl text-black mb-2">
          Order Not Found
        </h2>
        <p className="text-[#76777d] text-sm max-w-[280px] font-medium leading-relaxed">{error || "We couldn't find the order you're looking for."}</p>
        <button 
          onClick={() => router.push("/")}
          className="mt-10 bg-black text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-black/10 active:scale-95 hover:bg-zinc-800 transition-all uppercase tracking-wider text-xs"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  const getTimeElapsed = (createdAt: string) => {
    const start = new Date(createdAt).getTime();
    const current = now.getTime();
    const diffInMin = Math.floor((current - start) / (1000 * 60));
    
    if (diffInMin < 1) return "Just now";
    if (diffInMin < 60) return `${diffInMin}m elapsed`;
    const hours = Math.floor(diffInMin / 60);
    const mins = diffInMin % 60;
    return `${hours}h ${mins}m elapsed`;
  };

  const currentStep = STATUS_STEPS.indexOf(order.status);
  const restaurantLinkSlug = storeSlug || order.restaurantId;

  return (
    <div className="min-h-[100dvh] bg-[#fcfcfc] font-[family-name:var(--font-inter)] select-none flex flex-col">
      <Navbar showBackButton />

      <main className="w-full max-w-3xl mx-auto p-5 pb-32">
        
        {/* Restaurant Header */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-between mb-6 px-1"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-black/5 p-1.5 flex items-center justify-center overflow-hidden">
              {order.restaurant?.logoUrl ? (
                <img src={order.restaurant.logoUrl} alt={order.restaurant.name} className="w-full h-full object-contain" />
              ) : (
                <span className="text-xl font-black text-black">{order.restaurant?.name?.charAt(0) || "P"}</span>
              )}
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-manrope)] font-black text-lg text-black leading-tight">
                {order.restaurant?.name || (order.restaurantId === storeResId ? storeName : null) || "Order Details"}
              </h1>
              {order.table?.name && (
                <div className="flex items-center gap-1.5 text-[0.65rem] text-[#76777d] font-bold uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[10px]">location_on</span>
                  {order.table.name}
                </div>
              )}
            </div>
          </div>
          <div className="text-right">
             <div className="text-[0.65rem] text-[#76777d] font-bold uppercase tracking-widest mb-0.5">Order No</div>
             <div className="font-mono text-[0.75rem] font-black text-black bg-zinc-100 px-3 py-1.5 rounded-lg border border-black/5">
               #{order.orderNumber || orderId.slice(-6).toUpperCase()}
             </div>
          </div>
        </motion.div>

        {/* Unified Order Tracking Card */}
        <motion.section 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-black text-white p-7 rounded-[2rem] shadow-2xl shadow-black/20 mb-10 overflow-hidden relative"
        >
          {/* Background Icon */}
          <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
             <span className="material-symbols-outlined text-[140px] rotate-12">
               {order.status === "SERVED" ? "verified" : "speed"}
             </span>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full border border-white/5 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[0.65rem] font-black uppercase tracking-widest text-white/90">
                  {order.status === "SERVED" ? "Completed" : "Live Tracking"}
                </span>
              </div>
              <div className="px-3 py-1 bg-white/5 rounded-full border border-white/5 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[12px] text-white/40">schedule</span>
                <span className="text-[0.65rem] font-black uppercase tracking-widest text-white/70">
                  {getTimeElapsed(order.createdAt)}
                </span>
              </div>
            </div>

            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl mb-1 flex items-center gap-2">
              {order.status === "SERVED" ? "Order Served!" : "Preparing Meal"} 
              {order.status === "SERVED" ? "✨" : "🔥"}
            </h2>
            <p className="text-white/50 text-[0.875rem] font-medium mb-12 leading-relaxed max-w-[280px]">
              {STEP_DETAILS[order.status]?.description}
            </p>

            {/* Micro Stepper Component */}
            <div className="space-y-4">
              <div className="flex items-center gap-1.5">
                {STATUS_STEPS.map((step, idx) => (
                  <div 
                    key={step} 
                    className={`h-2 rounded-full transition-all duration-700 ease-out ${
                      idx <= currentStep ? "flex-1 bg-[#fd8b00]" : "w-3 bg-white/10"
                    }`} 
                  />
                ))}
              </div>
              <div className="flex justify-between items-center text-[0.6rem] font-black uppercase tracking-[0.15em] text-white/30">
                <span className={currentStep >= 0 ? "text-[#fd8b00]" : ""}>Placed</span>
                <span className={currentStep >= 1 ? "text-[#fd8b00]" : ""}>Accepted</span>
                <span className={currentStep >= 2 ? "text-[#fd8b00]" : ""}>Cooking</span>
                <span className={currentStep >= 3 ? "text-[#fd8b00]" : ""}>Served</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Items Summary Section */}
        <motion.section 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-[0px_8px_32px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] mb-6 overflow-hidden"
        >
          <div className="p-6 border-b border-zinc-50 flex items-center justify-between">
            <div>
              <h3 className="font-[family-name:var(--font-manrope)] font-black text-base text-black">
                Order Summary
              </h3>
              <p className="text-[0.65rem] text-[#76777d] font-bold uppercase tracking-wider mt-0.5">
                {order.items.length} {order.items.length === 1 ? 'item' : 'items'} in total
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-50 rounded-xl">
               <span className="material-symbols-outlined text-[1rem] text-[#76777d]">schedule</span>
               <span className="text-[0.7rem] font-bold text-black">{format(new Date(order.createdAt), "h:mm a")}</span>
            </div>
          </div>
          
          <div className="divide-y divide-zinc-50 px-2">
            <AnimatePresence>
              {order.items.map((item: any, idx: number) => (
                <motion.div 
                  key={item.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (idx * 0.05) }}
                  className="p-5 flex justify-between items-center bg-white hover:bg-zinc-50/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-100 text-black font-black rounded-2xl flex items-center justify-center text-[0.8rem] shadow-inner">
                      {item.quantity}<span className="text-[0.6rem] ml-0.5 opacity-40">×</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-[#191c1d] truncate max-w-[220px]">{item.name}</span>
                      <span className="text-[0.65rem] text-[#76777d] font-bold mt-0.5 italic">₹{item.price.toFixed(2)} / unit</span>
                    </div>
                  </div>
                  <span className="text-sm font-black text-[#191c1d]">₹{(item.price * item.quantity).toFixed(2)}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="mx-5 mb-5 p-5 bg-zinc-900 rounded-[2rem] flex justify-between items-center shadow-xl shadow-black/10">
            <div>
              <span className="text-[0.65rem] font-bold text-zinc-400 uppercase tracking-widest block mb-0.5">Total Paid</span>
              <span className="text-xl font-black text-white">₹{order.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 mb-1">
                 <div className={`w-1.5 h-1.5 rounded-full ${order.isPaid ? 'bg-green-400' : 'bg-orange-400'}`} />
                 <span className="text-[0.65rem] font-black text-white/90 uppercase tracking-widest">{order.isPaid ? 'Paid Online' : 'Pay at Counter'}</span>
              </div>
              <span className="text-[0.6rem] font-medium text-white/40">Secure Transaction</span>
            </div>
          </div>
        </motion.section>

        {/* Footer branding */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 mb-8 flex flex-col items-center justify-center py-6 border-t border-zinc-100"
        >
           <div className="flex items-center gap-2 mb-1.5 opacity-20">
             <img src="/Circular-favicon.png" alt="Plater Logo" className="w-5 h-5 grayscale" />
             <span className="text-[0.75rem] font-black tracking-[0.2em] text-black">PLATER</span>
           </div>
           <p className="text-[0.55rem] font-bold text-zinc-300 uppercase tracking-[0.3em]">The New Standard of Dining</p>
        </motion.div>
      </main>

      <AnimatePresence>
        {restaurantLinkSlug && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
          >
            <BottomTabBar restaurantId={restaurantLinkSlug} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

