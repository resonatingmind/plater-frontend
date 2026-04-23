"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { Navbar } from "@/components/menu/Navbar";
import { format } from "date-fns";
import Link from "next/link";

export default function MyOrdersClient() {
  const router = useRouter();
  const { orderHistory, restaurantSlug, restaurantId } = useCartStore();

  const handleOrderClick = (orderId: string) => {
    router.push(`/order/${orderId}`);
  };

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] select-none flex flex-col">
      {/* Branding Navbar */}
      <Navbar 
        restaurantName={orderHistory[0]?.restaurantName || "Plater"} 
        logoUrl={null}
        tableName={undefined}
      />

      <main className="flex-grow w-full max-w-2xl mx-auto p-5 pb-24">
        <div className="mb-6">
           <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] text-black tracking-tight">
             My Orders
           </h2>
           <p className="text-[#76777d] text-sm font-semibold tracking-tight">
             Track your recent dining experiences
           </p>
        </div>

        {orderHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-[0px_4px_16px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)]">
              <span className="material-symbols-outlined text-3xl text-[#76777d]">
                receipt_long
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-manrope)] font-bold text-lg text-black mb-1">
              No orders yet
            </h2>
            <p className="text-sm text-[#76777d] max-w-[200px]">
              When you place an order, it will appear here for you to track.
            </p>
            <button 
              onClick={() => router.push('/')}
              className="mt-8 px-6 py-2 bg-black text-white rounded-full text-xs font-black uppercase tracking-widest active:scale-95 transition-all"
            >
              Start Ordering
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orderHistory.map((order) => (
              <div
                key={order.orderId}
                onClick={() => handleOrderClick(order.orderId)}
                className="bg-white p-5 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] active:scale-[0.98] transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#f3f4f5] flex items-center justify-center font-black text-[#76777d]">
                      {order.restaurantName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-[#191c1d] group-hover:text-[#fd8b00] transition-colors leading-none mb-1">
                        {order.restaurantName}
                      </h3>
                      <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest">
                        #{order.orderId.slice(-8).toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <span className="text-[0.625rem] font-bold text-[#76777d] bg-[#f8f9fa] px-2 py-1 rounded-md">
                    {format(new Date(order.createdAt), "MMM d, h:mm a")}
                  </span>
                </div>

                <div className="flex justify-between items-end pt-4 border-t border-[rgba(0,0,0,0.04)]">
                  <div className="flex flex-col">
                    <span className="text-[0.6875rem] text-[#76777d] font-bold uppercase tracking-wider mb-0.5">
                      {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
                    </span>
                    <span className="text-[1.0625rem] font-black text-black">
                      ₹{order.totalAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-9 px-4 bg-black text-white rounded-full flex items-center text-[0.75rem] font-black uppercase tracking-widest shadow-lg shadow-black/10">
                    Track
                    <span className="material-symbols-outlined text-[1rem] ml-1">
                      near_me
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer branding */}
        <div className="mt-12 flex flex-col items-center justify-center py-6 opacity-30 grayscale">
           <div className="flex items-center gap-1.5 mb-1">
             <img src="/Circular-favicon.png" alt="Plater Logo" className="w-4 h-4" />
             <span className="text-[0.6875rem] font-black tracking-tight text-black">PLATER</span>
           </div>
           <p className="text-[0.5rem] font-bold text-[#76777d] uppercase tracking-[0.2em]">Contactless Dining Reimagined</p>
        </div>
      </main>

      <BottomTabBar restaurantId={restaurantSlug} />
    </div>
  );
}
