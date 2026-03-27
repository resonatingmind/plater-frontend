"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  ArrowLeft, 
  Clock, 
  ShoppingBag, 
  CreditCard, 
  ChevronRight
} from "lucide-react";

export default function SuccessPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Dynamic order details from query params with mock fallbacks
  const order = {
    id: searchParams.get("id") || "#PLT-882901",
    tableNumber: searchParams.get("table") || "Table 7",
    itemCount: Number(searchParams.get("count")) || 1,
    prepTime: "20-25 min",
    paymentMethod: searchParams.get("method") || "ONLINE", // ONLINE or COUNTER
  };
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleTrackOrder = () => {
    // In a real app, this would use the real order ID
    router.push(`/customer/order/status`);
  };

  const handleAddMore = () => {
    // Navigate back to menu
    router.back();
  };

  return (
    <div className="min-h-[100dvh] bg-white flex flex-col font-[family-name:var(--font-inter)] select-none">
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ y: -100, x: "-50%", opacity: 0 }}
            animate={{ y: 20, x: "-50%", opacity: 1 }}
            exit={{ y: -100, x: "-50%", opacity: 0 }}
            className="fixed top-0 left-1/2 z-[100] w-[90%] max-w-md"
          >
            <div className="bg-black text-white px-5 py-3 rounded-md shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-xl">
              <div className="w-8 h-8 bg-green-500/20 rounded-md flex items-center justify-center text-green-500">
                <CheckCircle2 size={18} />
              </div>
              <span className="text-sm font-semibold tracking-tight">Order sent to restaurant</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-[#f3f4f5]">
        <div className="w-full max-w-2xl mx-auto h-full flex items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleAddMore}
              className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-[#f3f4f5] transition-colors active:scale-90"
            >
              <ArrowLeft size={20} className="text-black" />
            </button>
            <span className="font-[family-name:var(--font-manrope)] font-black text-xl tracking-tighter text-black">
              Plater
            </span>
          </div>
          <div className="px-3 py-1 bg-[#f3f4f5] rounded-md">
            <span className="text-[0.625rem] font-bold text-black uppercase tracking-wider">
              {order.tableNumber}
            </span>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-grow w-full max-w-2xl mx-auto overflow-y-auto pb-40">
        {/* Success Icon Section */}
        <div className="px-5 mt-12 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-20 h-20 bg-green-50 rounded-md flex items-center justify-center text-green-600 mb-6 border border-green-100"
          >
            <CheckCircle2 size={40} strokeWidth={2.5} />
          </motion.div>

          <motion.h1 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="font-[family-name:var(--font-manrope)] font-extrabold text-3xl text-black tracking-tight text-center"
          >
            Order Placed
          </motion.h1>
          <motion.p 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-2 text-[#76777d] font-medium text-[1.0625rem] leading-snug text-center"
          >
            Waiting for restaurant to accept your order
          </motion.p>

          <motion.div 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 inline-flex bg-[#f3f4f5] px-4 py-2 rounded-md border border-black/5"
          >
            <span className="text-xs font-black text-black tracking-widest uppercase">{order.id}</span>
          </motion.div>
        </div>

        {/* Status Section */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-5 mt-12 p-6 bg-orange-50/50 rounded-md border border-orange-100/50 flex items-center justify-between"
        >
          <div className="flex flex-col gap-1">
            <span className="text-[0.625rem] font-bold text-orange-600/60 uppercase tracking-widest">Current Status</span>
            <span className="text-xl font-extrabold text-orange-900 tracking-tight">Waiting for acceptance</span>
          </div>
          <div className="w-12 h-12 bg-white rounded-md flex items-center justify-center shadow-sm text-orange-500 border border-orange-100">
            <Clock className="animate-pulse" size={24} />
          </div>
        </motion.div>

        {/* Info Grid */}
        <div className="px-5 mt-4 grid grid-cols-2 gap-4">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-5 bg-[#f8f9fa] rounded-md border border-[#f3f4f5] flex flex-col gap-3"
          >
            <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center shadow-sm text-black border border-[#f3f4f5]">
              <Clock size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest">Est. Time</span>
              <span className="font-bold text-[0.9375rem] text-black tracking-tight">{order.prepTime || "Updating..."}</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-5 bg-[#f8f9fa] rounded-md border border-[#f3f4f5] flex flex-col gap-3"
          >
            <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center shadow-sm text-black border border-[#f3f4f5]">
              <ShoppingBag size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest">Items</span>
              <span className="font-bold text-[0.9375rem] text-black tracking-tight">{order.itemCount} Items</span>
            </div>
          </motion.div>
        </div>

        {/* Payment Info */}
        <div className="px-5 mt-4 mb-3">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="p-5 bg-[#f8f9fa] rounded-md border border-[#f3f4f5] flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center shadow-sm text-black border border-[#f3f4f5]">
                <CreditCard size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest">Payment</span>
                <span className="font-bold text-sm text-black">
                  {order.paymentMethod === "ONLINE" ? "Paid online" : "Pay at counter"}
                </span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-md bg-black/5 flex items-center justify-center text-black">
              <ChevronRight size={18} />
            </div>
          </motion.div>
        </div>
      </main>

      {/* Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-[#f3f4f5] z-50">
        <div className="max-w-2xl mx-auto space-y-3">
          <button
            onClick={handleTrackOrder}
            className="w-full h-14 bg-black text-white rounded-md font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Track Order</span>
            <ChevronRight size={18} />
          </button>
          
          <button
            onClick={handleAddMore}
            className="w-full h-12 bg-white text-black border border-[#f3f4f5] rounded-md font-[family-name:var(--font-manrope)] font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Add More Items</span>
          </button>
        </div>
      </div>
    </div>
  );
}
