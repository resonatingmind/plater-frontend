"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { Navbar } from "@/components/menu/Navbar";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function MyOrdersClient() {
  const router = useRouter();
  const { orderHistory, restaurantSlug } = useCartStore();
  const [isHydrated, setIsHydrated] = React.useState(false);

  React.useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-[100dvh] bg-[#fcfcfc] flex flex-col">
        <Navbar showBackButton />
        <main className="flex-grow w-full max-w-3xl mx-auto p-5 pb-32 space-y-8">
          <div className="space-y-2 px-1">
            <div className="h-8 w-40 rounded-lg skeleton-shimmer" />
            <div className="h-4 w-64 rounded-md skeleton-shimmer" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-40 bg-white rounded-[2rem] border border-zinc-50 shadow-sm p-6 space-y-6 overflow-hidden">
                <div className="flex justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl skeleton-shimmer" />
                    <div className="space-y-2">
                      <div className="h-5 w-32 rounded-md skeleton-shimmer" />
                      <div className="h-3 w-16 rounded-md skeleton-shimmer" />
                    </div>
                  </div>
                  <div className="h-4 w-12 rounded-md skeleton-shimmer" />
                </div>
                <div className="flex justify-between items-end pt-5 border-t border-zinc-50 border-dashed">
                  <div className="space-y-2">
                    <div className="h-3 w-12 rounded-md skeleton-shimmer" />
                    <div className="h-8 w-24 rounded-md skeleton-shimmer" />
                  </div>
                  <div className="h-11 w-24 rounded-2xl skeleton-shimmer" />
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
    <div className="min-h-[100dvh] bg-[#fcfcfc] font-[family-name:var(--font-inter)] select-none flex flex-col">
      <Navbar showBackButton />

      <main className="flex-grow w-full max-w-3xl mx-auto p-5 pb-32">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 px-1"
        >
           <h2 className="font-[family-name:var(--font-manrope)] font-black text-2xl text-black tracking-tight leading-none mb-2">
             My Orders
           </h2>
           <p className="text-[#76777d] text-sm font-medium tracking-tight">
             Your recent dining experiences with Plater
           </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {orderHistory.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-zinc-100 rounded-[2.5rem]"
            >
              <div className="w-24 h-24 bg-zinc-50 rounded-full flex items-center justify-center mb-8 shadow-inner border border-zinc-100">
                <span className="material-symbols-outlined text-4xl text-zinc-300">
                  receipt_long
                </span>
              </div>
              <h2 className="font-[family-name:var(--font-manrope)] font-black text-xl text-black mb-2">
                No orders yet
              </h2>
              <p className="text-sm text-[#76777d] max-w-[220px] font-medium leading-relaxed">
                When you place an order, it will appear here for you to track.
              </p>
              <button 
                onClick={() => router.push('/')}
                className="mt-10 px-10 py-4 bg-black text-white rounded-2xl text-[0.7rem] font-black uppercase tracking-[0.2em] shadow-xl shadow-black/10 active:scale-95 transition-all"
              >
                Start Ordering
              </button>
            </motion.div>
          ) : (
            <div className="space-y-5">
              {orderHistory.map((order, idx) => (
                <motion.div
                  key={order.orderId}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleOrderClick(order.orderId)}
                  className="bg-white p-6 rounded-[2rem] shadow-[0px_4px_32px_rgba(0,0,0,0.03)] border border-[rgba(0,0,0,0.04)] active:scale-[0.98] transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-6 font-[family-name:var(--font-manrope)]">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center font-black text-black shadow-inner">
                        {order.restaurantName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-black text-lg text-black group-hover:text-[#fd8b00] transition-colors leading-tight mb-1">
                          {order.restaurantName === "Restaurant" ? "Restaurant" : order.restaurantName}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-[0.6rem] font-bold text-[#76777d] uppercase tracking-widest bg-zinc-100 px-2 py-0.5 rounded">
                            #{order.orderNumber || order.orderId.slice(-6).toUpperCase()}
                          </span>
                          {order.tableName && order.tableName !== "Table" && (
                            <span className="text-[0.6rem] font-bold text-zinc-900 border border-zinc-100 px-2 py-0.5 rounded">
                              {order.tableName}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[0.65rem] font-bold text-[#76777d] uppercase tracking-wider">
                        {format(new Date(order.createdAt), "MMM d")}
                      </span>
                      <span className="text-[0.65rem] font-bold text-zinc-300 uppercase tracking-wider">
                        {format(new Date(order.createdAt), "h:mm a")}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-end pt-5 border-t border-zinc-50 border-dashed">
                    <div className="flex flex-col">
                      <span className="text-[0.65rem] text-[#76777d] font-bold uppercase tracking-widest mb-1">
                        {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
                      </span>
                      <span className="text-2xl font-black text-black">
                        ₹{order.totalAmount.toFixed(2)}
                      </span>
                    </div>
                    <div className="h-11 px-6 bg-black text-white rounded-2xl flex items-center text-[0.7rem] font-black uppercase tracking-[0.2em] shadow-xl shadow-black/20 group-hover:bg-zinc-800 transition-colors">
                      Track
                      <span className="material-symbols-outlined text-[1.1rem] ml-1.5 animate-pulse">
                        near_me
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Footer branding */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-col items-center justify-center py-6 opacity-20 grayscale"
        >
           <div className="flex items-center gap-1.5 mb-1.5">
             <img src="/Circular-favicon.png" alt="Plater Logo" className="w-5 h-5" />
             <span className="text-[0.75rem] font-black tracking-[0.2em] text-black">PLATER</span>
           </div>
           <p className="text-[0.55rem] font-bold text-[#76777d] uppercase tracking-[0.3em]">Redefining the Dining Standard</p>
        </motion.div>
      </main>

      {restaurantSlug && <BottomTabBar restaurantId={restaurantSlug} />}
    </div>
  );
}
