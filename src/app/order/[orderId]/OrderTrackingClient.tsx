"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import apiClient from "@/services/apiClient";
import { useCartStore } from "@/store/cartStore";

import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { format } from "date-fns";

const STATUS_STEPS = ["NOT_ACCEPTED", "ACCEPTED", "PREPARING", "SERVED"];

export default function OrderTrackingClient() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.orderId as string;
  const { restaurantSlug: storeSlug } = useCartStore(); 
  
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = async () => {
    try {
      const res = await apiClient.get(`/guest/order/${orderId}`);
      if (res.data.data) {
        setOrder(res.data.data);
      }
    } catch (err) {
      setError("Failed to load order details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] flex flex-col p-5 pt-24 space-y-6">
        <div className="h-40 bg-white rounded-2xl animate-pulse shadow-sm" />
        <div className="h-64 bg-white rounded-2xl animate-pulse shadow-sm" />
        <div className="h-32 bg-white rounded-2xl animate-pulse shadow-sm" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
          <span className="material-symbols-outlined text-4xl text-red-500">error</span>
        </div>
        <h2 className="font-[family-name:var(--font-manrope)] font-bold text-xl text-black mb-2">
          Order Not Found
        </h2>
        <p className="text-[#76777d] text-sm max-w-[240px]">{error}</p>
        <button 
          onClick={() => router.push("/")}
          className="mt-8 bg-black text-white px-8 py-3 rounded-xl font-bold shadow-lg active:scale-95 transition-all"
        >
          Return Home
        </button>
      </div>
    );
  }

  const currentStep = STATUS_STEPS.indexOf(order.status);
  const restaurantLinkSlug = storeSlug || order.restaurantId;

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] select-none flex flex-col uppercase-none">
      {/* Premium Sticky Header */}
      <header className="sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-[rgba(0,0,0,0.04)]">
        <div className="w-full max-w-2xl mx-auto h-full flex items-center justify-between px-5">
           <div className="flex items-center">
              <button 
                onClick={() => router.push(`/my-orders`)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[rgba(0,0,0,0.04)] transition-colors active:scale-90"
              >
                <span className="material-symbols-outlined text-[1.25rem] text-black font-bold">
                  arrow_back
                </span>
              </button>
              <div className="ml-3">
                <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[0.9375rem] text-black leading-tight">
                  Track Order
                </h1>
                <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-wider">
                  #{order.id.slice(-8).toUpperCase()}
                </span>
              </div>
           </div>
           
           <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f3f4f5] rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[0.625rem] font-bold text-[#191c1d] uppercase tracking-widest leading-none">
                Live Status
              </span>
           </div>
        </div>
      </header>

      <main className="w-full max-w-2xl mx-auto p-5 pb-32">
        {/* Order Status Visualization */}
        <section className="bg-black text-white p-6 rounded-3xl shadow-xl shadow-black/10 mb-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
             <span className="material-symbols-outlined text-[120px] rotate-12">rocket_launch</span>
          </div>
          
          <div className="relative z-10">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-xl mb-1 flex items-center gap-2">
              {order.status === "SERVED" ? "Order Delivered!" : "Preparing your meal"} 
              <span className="animate-bounce">🍜</span>
            </h2>
            <p className="text-white/60 text-[0.8125rem] font-medium mb-6">
              {order.status === "NOT_ACCEPTED" ? "Waiting for restaurant confirmation" : 
               order.status === "ACCEPTED" ? "Confirmed and queueing..." : 
               order.status === "PREPARING" ? "Chef is working their magic" : 
               "Your order has been served"}
            </p>

            {/* Micro Stepper */}
            <div className="flex items-center gap-1">
              {STATUS_STEPS.map((step, idx) => (
                <div 
                  key={step} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx <= currentStep ? "flex-1 bg-[#fd8b00]" : "w-3 bg-white/20"
                  }`} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Status Stepper */}
        <section className="bg-white p-6 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] mb-6">
           <div className="relative space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#f3f4f5]">
              {STATUS_STEPS.map((step, index) => {
                const isActive = order.status === step;
                const isPast = index <= currentStep;
                
                return (
                  <div key={step} className="flex items-start gap-5 relative group">
                    <div className={`w-[24px] h-[24px] rounded-full flex items-center justify-center z-10 transition-colors duration-500 shadow-sm ${
                      isActive ? "bg-black scale-110" : isPast ? "bg-black" : "bg-[#f3f4f5]"
                    }`}>
                      {isPast ? (
                        <span className="material-symbols-outlined text-[0.75rem] text-white font-bold">check</span>
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-[#76777d]/30" />
                      )}
                    </div>
                    
                    <div className="flex flex-col flex-1">
                      <h4 className={`text-[0.875rem] font-bold tracking-tight transition-colors ${
                        isActive ? "text-black" : isPast ? "text-black/60" : "text-[#76777d]"
                      }`}>
                        {step.replace("_", " ").charAt(0) + step.replace("_", " ").slice(1).toLowerCase()}
                      </h4>
                      {isActive && (
                        <p className="text-[0.75rem] text-[#76777d] mt-1 pr-6 leading-relaxed animate-in fade-in slide-in-from-left-2 transition-all">
                             {step === "PREPARING" ? "Your food is being prepared. It won't be long now!" :
                              step === "ACCEPTED" ? "Order confirmed. Our team is getting ready." :
                              step === "SERVED" ? "Enjoy your delicious meal! Bon appétit." :
                              "Your order is reaching the kitchen..."}
                        </p>
                      )}
                    </div>
                    {isActive && (
                      <div className="flex-shrink-0 flex items-center justify-center p-2 bg-[#f3f4f5] rounded-xl">
                        <div className="flex gap-0.5">
                           <div className="w-1 h-3 bg-black/10 rounded-full animate-[bounce_1s_infinite_-0.3s]" />
                           <div className="w-1 h-3 bg-black/10 rounded-full animate-[bounce_1s_infinite_-0.15s]" />
                           <div className="w-1 h-3 bg-black/10 rounded-full animate-[bounce_1s_infinite_0s]" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
           </div>
        </section>

        {/* Items Summary Section */}
        <section className="bg-white rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] mb-6 overflow-hidden">
          <div className="p-5 border-b border-[rgba(0,0,0,0.04)] flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-manrope)] font-extrabold text-[0.875rem] text-black">
              Items Summary
            </h3>
            <span className="text-[0.6875rem] font-bold text-[#76777d]">
              {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          
          <div className="divide-y divide-[rgba(0,0,0,0.04)]">
            {order.items.map((item: any) => (
              <div key={item.id} className="p-4 flex justify-between items-center bg-white">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-[#f3f4f5] text-black font-black rounded-lg flex items-center justify-center text-[0.75rem]">
                     {item.quantity}×
                   </div>
                   <div className="flex flex-col">
                      <span className="text-sm font-bold text-[#191c1d] truncate max-w-[200px]">{item.name}</span>
                      <span className="text-[0.6875rem] text-[#76777d] font-semibold">₹{item.price.toFixed(2)} / unit</span>
                   </div>
                 </div>
                 <span className="text-[0.875rem] font-extrabold text-[#191c1d]">₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="p-5 bg-[#fafbfc] flex justify-between items-center border-t border-dashed border-[rgba(0,0,0,0.1)]">
            <span className="text-[0.9375rem] font-bold text-[#76777d]">Total Amount</span>
            <span className="text-[1.25rem] font-black text-[#191c1d]">₹{order.totalAmount.toFixed(2)}</span>
          </div>

          <div className="px-5 py-4 flex items-center justify-between bg-white border-t border-[rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-2">
               <span className="material-symbols-outlined text-[1.125rem] text-black/40">schedule</span>
               <span className="text-[0.75rem] font-bold text-[#76777d]">Placed at {format(new Date(order.createdAt), "h:mm a")}</span>
            </div>
            <div className="flex items-center gap-2">
               <div className={`w-2 h-2 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-orange-500'}`} />
               <span className="text-[0.75rem] font-black text-black uppercase tracking-wider">{order.isPaid ? 'Paid' : 'Cash at Counter'}</span>
            </div>
          </div>
        </section>

        {/* Footer branding */}
        <div className="mt-8 mb-8 flex flex-col items-center justify-center py-6 border-t border-[rgba(0,0,0,0.04)] opacity-30">
           <div className="flex items-center gap-1.5 mb-1">
             <img src="/Circular-favicon.png" alt="Plater Logo" className="w-4 h-4 grayscale" />
             <span className="text-[0.6875rem] font-black tracking-tight text-black">PLATER</span>
           </div>
           <p className="text-[0.5rem] font-bold text-[#76777d] uppercase tracking-[0.2em]">Premium Dining Experience</p>
        </div>
      </main>

      {restaurantLinkSlug && <BottomTabBar restaurantId={restaurantLinkSlug} />}
    </div>
  );
}

