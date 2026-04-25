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
import { EmptyState } from "@/components/menu/EmptyState";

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
  
  const [mounted, setMounted] = useState(false);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());
  const prevStatusRef = useRef<string | null>(null);

  // Splash animation state (consistent with MenuPageClient)
  const [isSplashRendered, setIsSplashRendered] = React.useState(true);
  const [isSplashHiding, setIsSplashHiding] = React.useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setNow(new Date()), 30000); // Update every 30s
    return () => clearInterval(timer);
  }, []);

  const fetchOrder = async () => {
    try {
      const res = await apiClient.get(`/guest/order/${orderId}`);
      if (res.data.data) {
        setOrder(res.data.data);
        
        // Update global history with latest status
        useCartStore.getState().updateOrderStatus(orderId, res.data.data.status);
        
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

    if (typeof window !== "undefined") {
      const splashKey = `splash_shown_order_${orderId}`;
      const hasShown = sessionStorage.getItem(splashKey);
      
      if (hasShown) {
        setIsSplashRendered(false);
      } else {
        // Mark as shown
        sessionStorage.setItem(splashKey, "true");
        
        // Smooth entrance delay before hiding
        const fadeTimer = setTimeout(() => {
          setIsSplashHiding(true);
        }, 1200);

        const removeTimer = setTimeout(() => {
          setIsSplashRendered(false);
        }, 1800);

        return () => {
          clearTimeout(fadeTimer);
          clearTimeout(removeTimer);
        };
      }
    }

    return () => clearInterval(interval);
  }, [orderId]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex flex-col">
        <Navbar showBackButton />
        <main className="flex-grow w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto p-5 pb-32 space-y-8 animate-in fade-in duration-500">
          {/* Header Skeleton */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gray-100" />
              <div className="space-y-2">
                <div className="h-5 w-32 rounded-md bg-gray-100" />
                <div className="h-3 w-20 rounded-md bg-gray-50" />
              </div>
            </div>
            <div className="space-y-2 flex flex-col items-end">
              <div className="h-3 w-12 rounded-md bg-gray-50" />
              <div className="h-8 w-24 rounded-lg bg-gray-100" />
            </div>
          </div>

          {/* Status Card Skeleton */}
          <div className="h-56 bg-zinc-900 rounded-[2rem] p-8 space-y-4 relative overflow-hidden">
             <div className="relative z-10 space-y-6">
                <div className="h-6 w-32 rounded-full bg-white/10" />
                <div className="space-y-3">
                  <div className="h-10 w-56 rounded-lg bg-white/10" />
                  <div className="h-4 w-40 rounded-lg bg-white/5" />
                </div>
                <div className="h-2 w-full rounded-full mt-8 bg-white/10" />
             </div>
          </div>

          {/* Items Skeleton */}
          <div className="bg-white p-7 rounded-2xl border border-[rgba(0,0,0,0.04)] space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50" />
                  <div className="space-y-2">
                    <div className="h-4 w-32 rounded-md bg-gray-100" />
                    <div className="h-3 w-20 rounded-md bg-gray-50" />
                  </div>
                </div>
                <div className="h-5 w-16 rounded-md bg-gray-100" />
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (error || !order) {
    const restaurantLinkSlug = storeSlug || (params.restaurantId as string);
    return (
      <div className="min-h-[100dvh] bg-white flex flex-col">
        <Navbar showBackButton />
        <main className="flex-grow flex items-center justify-center p-6 pb-24">
          <EmptyState 
            title="Order Not Found"
            description={error || "We couldn't find the order you're looking for. It might have been cleared or the link is incorrect."}
            icon="search_off"
            actionLabel={restaurantLinkSlug ? "Return to Menu" : "Explore Restaurants"}
            onAction={() => router.push(restaurantLinkSlug ? `/r/${restaurantLinkSlug}` : "/r")}
            secondaryActionLabel="View My Orders"
            onSecondaryAction={() => router.push("/my-orders")}
          />
        </main>
        {restaurantLinkSlug && <BottomTabBar restaurantId={restaurantLinkSlug} />}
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
    <div className="min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] selection:bg-[#fd8b00]/20 select-none flex flex-col">
      <style>{`
        html, body { 
          -webkit-overflow-scrolling: touch !important; 
          scroll-behavior: auto !important;
        }
      `}</style>

      {/* Splash Logo Overlay (consistent with MenuPageClient) */}
      <AnimatePresence>
        {isSplashRendered && (
          <motion.div 
            id="splash-overlay"
            initial={{ opacity: 1 }}
            animate={{ opacity: isSplashHiding ? 0 : 1, scale: isSplashHiding ? 1.05 : 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#f8f9fa] flex items-center justify-center z-[100] pointer-events-none"
          >
            <div className="flex flex-col items-center justify-center">
              <div className="w-[110px] h-[110px] mb-2">
                 <img src="/Circular-favicon.png" alt="Plater Logo" className="w-full h-full object-contain drop-shadow-2xl" />
              </div>
              <span className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.75rem] tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#191c1d] to-[#5a5c63]">
                Plater
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar showBackButton />

      <main className="flex-grow w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto pb-32 flex flex-col gap-8">
        
        {/* Restaurant Header */}
        <div className="px-5 pt-6">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-[rgba(0,0,0,0.04)] flex items-center justify-center overflow-hidden">
                {order.restaurant?.logoUrl ? (
                  <img src={order.restaurant.logoUrl} alt={order.restaurant.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="text-2xl font-black text-black">{order.restaurant?.name?.charAt(0) || "P"}</span>
                )}
              </div>
              <div>
                <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-xl text-black leading-tight mb-1">
                  {order.restaurant?.name || (order.restaurantId === storeResId ? storeName : null) || "Order Details"}
                </h1>
                {order.table?.name && (
                  <div className="flex items-center gap-1.5 text-[0.65rem] text-[#76777d] font-extrabold uppercase tracking-widest">
                    <span className="material-symbols-outlined text-[12px]">location_on</span>
                    {order.table.name}
                  </div>
                )}
              </div>
            </div>
            <div className="text-right">
               <div className="text-[0.6rem] text-[#76777d] font-extrabold uppercase tracking-[0.15em] mb-1.5 opacity-60">Order No</div>
               <div className="font-[family-name:var(--font-manrope)] text-[0.875rem] font-extrabold text-black bg-white px-4 py-2 rounded-xl border border-[rgba(0,0,0,0.04)] shadow-sm">
                 #{order.orderNumber || orderId.slice(-6).toUpperCase()}
               </div>
            </div>
          </motion.div>
        </div>

        {/* Unified Order Tracking Card */}
        <div className="px-5">
          <motion.section 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="w-full text-white p-8 rounded-[2.5rem] shadow-[0px_20px_40px_rgba(0,0,0,0.15)] overflow-hidden relative"
            style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
          >
            {/* Background Icon */}
            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
               <span className="material-symbols-outlined text-[160px] rotate-12 scale-110">
                 {order.status === "SERVED" ? "verified" : "speed"}
               </span>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 px-3.5 py-1.5 bg-white/10 rounded-full border border-white/5 backdrop-blur-sm">
                  <span className={`w-2 h-2 rounded-full ${order.status === "SERVED" ? 'bg-green-400' : 'bg-[#fd8b00] animate-pulse'}`} />
                  <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-white/90">
                    {order.status === "SERVED" ? "COMPLETED" : "LIVE TRACKING"}
                  </span>
                </div>
                <div className="px-3.5 py-1.5 bg-white/5 rounded-full border border-white/5 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px] text-white/40">schedule</span>
                  <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-white/70">
                    {getTimeElapsed(order.createdAt)}
                  </span>
                </div>
              </div>

              <h2 className="font-[family-name:var(--font-manrope)] font-black text-[1.75rem] mb-2 flex items-center gap-3">
                {order.status === "SERVED" ? "Order Served!" : "Preparing Meal"} 
                {order.status === "SERVED" ? "✨" : "🔥"}
              </h2>
              <p className="text-white/50 text-[0.9375rem] font-medium mb-12 leading-relaxed max-w-[300px]">
                {STEP_DETAILS[order.status]?.description}
              </p>

              {/* Micro Stepper Component */}
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  {STATUS_STEPS.map((step, idx) => (
                    <div 
                      key={step} 
                      className={`h-2.5 rounded-full transition-all duration-1000 ease-out ${
                        idx <= currentStep ? (order.status === "SERVED" ? "flex-1 bg-green-400" : "flex-1 bg-[#fd8b00]") : "w-4 bg-white/10"
                      }`} 
                    />
                  ))}
                </div>
                <div className="flex justify-between items-center text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-white/20">
                  <span className={currentStep >= 0 ? (order.status === "SERVED" ? "text-green-400" : "text-[#fd8b00]") : ""}>Placed</span>
                  <span className={currentStep >= 1 ? (order.status === "SERVED" ? "text-green-400" : "text-[#fd8b00]") : ""}>Accepted</span>
                  <span className={currentStep >= 2 ? (order.status === "SERVED" ? "text-green-400" : "text-[#fd8b00]") : ""}>Cooking</span>
                  <span className={currentStep >= 3 ? (order.status === "SERVED" ? "text-green-400" : "text-[#fd8b00]") : ""}>Served</span>
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Items Summary Section */}
        <div className="px-5">
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full bg-white rounded-[2rem] shadow-[0px_8px_32px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] overflow-hidden"
          >
            <div className="p-6 border-b border-[rgba(0,0,0,0.04)] flex items-center justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-manrope)] font-black text-[1.125rem] text-black tracking-tight flex items-center gap-2 uppercase">
                  Order Summary
                </h3>
                <p className="text-[0.65rem] text-[#76777d] font-extrabold uppercase tracking-widest mt-1">
                  {order.items.length} {order.items.length === 1 ? 'UNIT' : 'UNITS'} IN TOTAL
                </p>
              </div>
              <div className="flex items-center gap-2.5 px-4 py-2 bg-[#f8f9fa] rounded-xl border border-[rgba(0,0,0,0.04)] shadow-sm">
                 <span className="material-symbols-outlined text-[1.125rem] text-[#76777d]">schedule</span>
                 <span className="text-[0.8125rem] font-extrabold text-black">{format(new Date(order.createdAt), "h:mm a")}</span>
              </div>
            </div>
            
            <div className="divide-y divide-[rgba(0,0,0,0.04)] px-2">
              <AnimatePresence>
                {order.items.map((item: any, idx: number) => (
                  <motion.div 
                    key={item.id} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (idx * 0.05) }}
                    className="p-5 flex justify-between items-center bg-white hover:bg-[#f8f9fa]/50 transition-colors"
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-[#f8f9fa] text-black font-black rounded-2xl flex items-center justify-center text-[0.9375rem] shadow-sm border border-[rgba(0,0,0,0.04)]">
                        {item.quantity}<span className="text-[0.65rem] ml-1 opacity-30">×</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-[#191c1d] truncate max-w-[200px] font-[family-name:var(--font-manrope)]">{item.name}</span>
                        <span className="text-[0.7rem] text-[#76777d] font-bold mt-1 uppercase tracking-wider font-[family-name:var(--font-inter)]">₹{item.price.toLocaleString('en-IN')} / UNIT</span>
                      </div>
                    </div>
                    <span className="text-[1rem] font-black text-black font-[family-name:var(--font-manrope)]">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="p-2 border-t border-[rgba(0,0,0,0.04)] bg-[#fafbfc]">
              <div className="p-6 bg-black text-white rounded-[1.75rem] flex justify-between items-center shadow-xl shadow-black/10 transition-all active:scale-[0.99]" style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}>
                <div>
                  <span className="text-[0.625rem] font-bold text-white/40 uppercase tracking-[0.2em] block mb-1 font-[family-name:var(--font-inter)]">Total Payable</span>
                  <span className="text-[1.75rem] font-[family-name:var(--font-manrope)] font-black text-white leading-none">₹{order.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-2.5 mb-1">
                     <div className={`w-2 h-2 rounded-full ${order.isPaid ? 'bg-green-400' : 'bg-[#fd8b00]'} animate-pulse`} />
                     <span className="text-[0.7rem] font-black text-white uppercase tracking-[0.1em] font-[family-name:var(--font-manrope)]">{order.isPaid ? 'Paid Online' : 'Pay at Counter'}</span>
                  </div>
                  {order.isPaid && (
                    <span className="text-[0.6rem] font-bold text-white/30 uppercase tracking-[0.1em] font-[family-name:var(--font-inter)]">Verified Transaction</span>
                  )}
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Action Button - consistent with "Add More" style */}
        <div className="px-5">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <button 
              onClick={() => router.push(`/r/${restaurantLinkSlug}`)}
              className="w-full group bg-white border border-[rgba(0,0,0,0.08)] text-black font-bold text-sm py-4 rounded-2xl shadow-sm flex items-center gap-2 justify-center active:scale-[0.98] transition-all hover:bg-[#f8f9fa] font-[family-name:var(--font-manrope)]"
            >
              <span className="material-symbols-outlined text-[1.125rem] group-hover:rotate-90 transition-transform">restaurant_menu</span>
              Order Something Else
            </button>
          </motion.div>
        </div>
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
