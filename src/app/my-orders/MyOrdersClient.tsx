"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { Navbar } from "@/components/menu/Navbar";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { EmptyState } from "@/components/menu/EmptyState";
import apiClient from "@/services/apiClient";

export default function MyOrdersClient() {
  const router = useRouter();
  const { orderHistory, restaurantSlug, restaurantId } = useCartStore();
  const [isHydrated, setIsHydrated] = React.useState(false);

  // Splash animation state (consistent with MenuPageClient)
  const [isSplashRendered, setIsSplashRendered] = React.useState(true);
  const [isSplashHiding, setIsSplashHiding] = React.useState(false);

  React.useEffect(() => {
    setIsHydrated(true);

    if (typeof window !== "undefined") {
      const splashKey = restaurantId ? `splash_shown_${restaurantId}` : 'splash_shown_global';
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
  }, [restaurantId]);
  
  // Refresh statuses for active orders
  React.useEffect(() => {
    if (!isHydrated) return;

    const activeOrders = orderHistory.filter(o => 
      o.status !== "SERVED" && 
      (new Date().getTime() - new Date(o.createdAt).getTime()) < 24 * 60 * 60 * 1000
    );

    activeOrders.forEach(async (order) => {
      try {
        const res = await apiClient.get(`/guest/order/${order.orderId}`);
        if (res.data.data) {
          useCartStore.getState().updateOrderStatus(order.orderId, res.data.data.status);
        }
      } catch (err) {
        console.error("Failed to refresh status for order", order.orderId);
      }
    });
  }, [isHydrated, orderHistory.length]);

  if (!isHydrated) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col">
        <Navbar showBackButton />
        <main className="flex-grow w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto p-5 pb-32 space-y-8 animate-in fade-in duration-500">
          <div className="space-y-2">
            <div className="h-8 w-40 rounded-lg bg-gray-100" />
            <div className="h-4 w-64 rounded-md bg-gray-50" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-40 bg-white rounded-3xl border border-[rgba(0,0,0,0.04)] shadow-sm p-6 space-y-6 overflow-hidden">
                <div className="flex justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gray-100" />
                    <div className="space-y-2">
                      <div className="h-5 w-32 rounded-md bg-gray-100" />
                      <div className="h-3 w-16 rounded-md bg-gray-50" />
                    </div>
                  </div>
                  <div className="h-4 w-12 rounded-md bg-gray-100" />
                </div>
                <div className="flex justify-between items-end pt-5 border-t border-[rgba(0,0,0,0.04)] border-dashed">
                  <div className="space-y-2">
                    <div className="h-3 w-12 bg-gray-50 mb-1" />
                    <div className="h-8 w-24 rounded-lg bg-gray-100" />
                  </div>
                  <div className="h-11 w-24 rounded-2xl bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  const handleOrderClick = (orderId: string) => {
    router.push(`/order/${orderId}`);
  };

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

      <main className="flex-grow w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto p-5 pb-32">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-10"
        >
           <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-3xl text-black tracking-tight leading-none mb-3 uppercase">
             My Orders
           </h2>
           <p className="text-[#76777d] text-[0.9375rem] font-medium tracking-tight">
             Your recent dining experiences with Plater
           </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {orderHistory.length === 0 ? (
            <div className="py-20">
              <EmptyState 
                title="No orders yet"
                description="When you place an order, it will appear here for you to track and manage. Ready to grab some food?"
                icon="receipt_long"
                actionLabel="Explore Restaurants"
                onAction={() => router.push("/r")}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {orderHistory.map((order, idx) => (
                <motion.div
                  key={order.orderId}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleOrderClick(order.orderId)}
                  className="bg-white p-7 rounded-[2rem] shadow-[0px_8px_32px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] active:scale-[0.98] active:bg-[#f8f9fa] transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-8 font-[family-name:var(--font-manrope)]">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#f8f9fa] border border-[rgba(0,0,0,0.04)] flex items-center justify-center font-extrabold text-black shadow-sm group-hover:scale-105 transition-transform duration-300">
                        {order.restaurantName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-xl text-black group-hover:text-[#F15E22] transition-colors leading-tight mb-1.5 truncate max-w-[160px] md:max-w-none">
                          {order.restaurantName}
                        </h3>
                        <div className="flex items-center gap-2.5">
                          <span className="text-[0.625rem] font-extrabold text-[#76777d] uppercase tracking-[0.1em] bg-[#f8f9fa] px-2.5 py-1 rounded-md border border-[rgba(0,0,0,0.02)]">
                            #{order.orderNumber || order.orderId.slice(-6).toUpperCase()}
                          </span>
                          {order.tableName && order.tableName !== "Table" && (
                            <span className="text-[0.625rem] font-extrabold text-black/40 border border-[rgba(0,0,0,0.04)] px-2.5 py-1 rounded-md">
                              {order.tableName}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[0.7rem] font-extrabold text-[#76777d] uppercase tracking-[0.05em]">
                        {format(new Date(order.createdAt), "MMM d, yyyy")}
                      </span>
                      <span className="text-[0.65rem] font-bold text-[#76777d]/50 uppercase tracking-[0.05em]">
                        {format(new Date(order.createdAt), "h:mm a")}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-end pt-6 border-t border-[rgba(0,0,0,0.04)] border-dashed">
                    <div className="flex flex-col">
                      <span className="text-[0.625rem] text-[#76777d] font-extrabold uppercase tracking-[0.15em] mb-1.5">
                        {order.itemCount} {order.itemCount === 1 ? 'UNIT' : 'UNITS'}
                      </span>
                      <span className="text-[1.75rem] font-[family-name:var(--font-manrope)] font-black text-black leading-none">
                        ₹{order.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div 
                      className={`h-12 px-7 rounded-xl flex items-center text-[0.75rem] font-extrabold uppercase tracking-[0.15em] shadow-[0px_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:-translate-y-1 ${
                        order.status === "SERVED" 
                        ? "bg-green-500 text-white group-hover:bg-green-600" 
                        : "bg-black text-white group-hover:bg-zinc-800"
                      }`}
                      style={order.status !== "SERVED" ? { background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" } : {}}
                    >
                      {order.status === "SERVED" ? "Served" : "Track"}
                      <span className={`material-symbols-outlined text-[1.125rem] ml-2 ${order.status !== "SERVED" ? "animate-pulse" : ""}`}>
                        {order.status === "SERVED" ? "check_circle" : "near_me"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {restaurantSlug && (
           <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
          >
            <BottomTabBar restaurantId={restaurantSlug} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
