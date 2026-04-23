"use client";

import React, { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useRouter, useParams } from "next/navigation";
import { getRestaurantById } from "@/lib/menu";
import apiClient from "@/services/apiClient";

export default function CheckoutPageClient() {
  const router = useRouter();
  const params = useParams();
  const resIdFromParams = params.restaurantId as string;
  
  const { 
    items, 
    restaurantId,
    tableToken,
    getSubtotal,
    clearCart,
    updateQuantity,
    removeItem
  } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "UPI">("CASH");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [restaurant, setRestaurant] = useState<any>(null);

  useEffect(() => {
    const idToUse = resIdFromParams || restaurantId;
    if (idToUse) {
      getRestaurantById(idToUse).then(data => {
        setRestaurant(data);
        if (data && !data.acceptingOrders) {
          setError("This restaurant is currently not accepting orders.");
        }
      });
    }
  }, [resIdFromParams, restaurantId]);

  const subtotal = getSubtotal();

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    setError(null);

    if (restaurant && !restaurant.acceptingOrders) {
      setError("This restaurant is currently closed and not accepting orders.");
      setIsProcessing(false);
      return;
    }

    try {
      const payload = {
        restaurantId: restaurant?.id || restaurantId,
        tableId: tableToken || null,
        items: items.map(i => ({ itemId: i.menuItemId, quantity: i.quantity })),
        paymentMethod: paymentMethod,
      };

      const publicId = restaurant?.slug || resIdFromParams;
      const res = await apiClient.post(`/guest/restaurant/${publicId}/order`, payload);
      const data = res.data.data;
      
      // Save to history
      useCartStore.getState().addOrderToHistory({
        orderId: data.orderId,
        restaurantId: restaurant?.id || restaurantId || "",
        restaurantSlug: publicId || "",
        restaurantName: restaurant?.name || "Restaurant",
        totalAmount: subtotal,
        itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
        createdAt: new Date().toISOString(),
      });

      clearCart();
      router.push(`/order/${data.orderId}`);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to process order. Please try again.");
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-[rgba(0,0,0,0.04)]">
          <span className="material-symbols-outlined text-3xl text-[#76777d]">
            shopping_cart_off
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-manrope)] font-bold text-xl text-[#191c1d] mb-2 tracking-tight">
          Your cart is empty
        </h2>
        <p className="text-[#76777d] text-sm mb-6 max-w-[240px]">
          Looks like you haven't added anything to your cart yet.
        </p>
        <button 
          onClick={() => router.push(`/r/${resIdFromParams}`)}
          className="bg-black text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-black/10 active:scale-95 transition-all"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col font-[family-name:var(--font-inter)] select-none">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-[rgba(0,0,0,0.04)]">
        <div className="w-full max-w-2xl mx-auto h-full flex items-center px-5">
          <button 
            onClick={() => router.push(`/r/${resIdFromParams}`)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[rgba(0,0,0,0.04)] transition-colors active:scale-90"
            disabled={isProcessing}
          >
            <span className="material-symbols-outlined text-[1.25rem] text-black font-bold">
              arrow_back
            </span>
          </button>
          <div className="flex flex-col ml-3">
            <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.0625rem] text-black leading-tight tracking-tight">
              Review Order
            </h1>
            <span className="font-[family-name:var(--font-inter)] font-semibold text-[0.625rem] text-[#76777d] uppercase tracking-[0.1em]">
              {restaurant?.name || "Restaurant"}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-2xl mx-auto overflow-y-auto pb-32">
        {/* Error State */}
        {error && (
          <div className="mx-5 mt-4 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <span className="material-symbols-outlined text-[1.25rem] text-red-600">error</span>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-red-900 mb-0.5">Order Error</h4>
              <p className="text-xs text-red-700 leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {/* Order Items Section */}
        <div className="px-5 pt-6 pb-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[0.9375rem] text-black tracking-tight flex items-center gap-2">
              <span className="material-symbols-outlined text-[1.125rem]">shopping_bag</span>
              Order Summary
            </h2>
            <span className="text-[0.6875rem] font-bold text-[#76777d] uppercase tracking-wider bg-[#f3f4f5] px-2 py-1 rounded-md">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          
          <div className="bg-white rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] overflow-hidden">
            <div className="divide-y divide-[rgba(0,0,0,0.04)]">
              {items.map((item) => (
                <div key={item.cartItemId} className="p-4 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="text-sm font-bold text-[#191c1d] truncate">{item.name}</h3>
                    </div>
                    <p className="text-[0.8125rem] font-semibold text-black/40">₹{item.price.toFixed(2)}</p>
                    <button 
                      onClick={() => removeItem(item.cartItemId)} 
                      className="text-[0.6875rem] text-red-500 font-bold mt-2 uppercase tracking-wider hover:opacity-70 transition-opacity"
                    >
                      Remove
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-3 bg-[#f8f9fa] rounded-xl p-1 border border-[rgba(0,0,0,0.02)]">
                    <button 
                      onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)} 
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm border border-[rgba(0,0,0,0.05)] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[1.125rem] text-black font-bold">remove</span>
                    </button>
                    <span className="text-[0.875rem] font-extrabold w-5 text-center text-black">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)} 
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm border border-[rgba(0,0,0,0.05)] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[1.125rem] text-black font-bold">add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#fafbfc] px-4 py-4 flex items-center justify-between border-t border-[rgba(0,0,0,0.04)]">
              <span className="text-sm font-semibold text-[#76777d]">Total Amount</span>
              <span className="text-[1.125rem] font-black text-black">₹{subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Add More Button */}
        <div className="px-5 mt-2">
          <button 
            onClick={() => router.push(`/r/${resIdFromParams}`)}
            className="w-full group bg-white border border-[rgba(0,0,0,0.08)] text-black font-bold text-sm py-3.5 rounded-2xl shadow-sm flex items-center gap-2 justify-center active:scale-[0.98] transition-all hover:bg-[#f8f9fa]"
          >
            <span className="material-symbols-outlined text-[1.125rem] group-hover:rotate-90 transition-transform">add</span>
            Add more items
          </button>
        </div>

        {/* Payment Methods Section */}
        <div className="px-5 mt-8">
          <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[0.9375rem] text-black tracking-tight mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-[1.125rem]">payments</span>
            Select Payment Method
          </h2>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => setPaymentMethod("CASH")}
              className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-200 ${
                paymentMethod === "CASH" 
                ? "border-black bg-white shadow-md shadow-black/5" 
                : "border-[rgba(0,0,0,0.04)] bg-white opacity-70"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === "CASH" ? "bg-black text-white" : "bg-[#f3f4f5] text-[#76777d]"}`}>
                  <span className="material-symbols-outlined text-[1.25rem]">payments</span>
                </div>
                <div className="text-left">
                  <span className="block text-sm font-bold text-[#191c1d]">Pay at Counter</span>
                  <span className="block text-[0.6875rem] font-semibold text-[#76777d]">Cash or Card at restaurant</span>
                </div>
              </div>
              {paymentMethod === "CASH" && (
                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-[1rem] font-bold">check</span>
                </div>
              )}
            </button>

            <div className="flex items-center justify-between p-4 rounded-2xl border border-[rgba(0,0,0,0.04)] bg-[#f8f9fa] opacity-60">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#f3f4f5] text-[#76777d] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[1.25rem]">qr_code_scanner</span>
                </div>
                <div className="text-left">
                  <span className="block text-sm font-bold text-[#76777d]">Online Payment (UPI)</span>
                  <span className="block text-[0.625rem] font-bold text-black/30 uppercase tracking-widest mt-0.5">Coming Soon</span>
                </div>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-[rgba(0,0,0,0.1)]"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Primary Sticky Bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/95 backdrop-blur-md border-t border-[rgba(0,0,0,0.04)] z-50 shadow-[0px_-12px_32px_rgba(0,0,0,0.08)]">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <div className="flex flex-col flex-shrink-0">
             <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-wider">Total Payable</span>
             <span className="text-[1.25rem] font-black text-black leading-none">₹{subtotal.toFixed(2)}</span>
          </div>
          
          <button
            disabled={isProcessing || (restaurant && !restaurant.acceptingOrders)}
            onClick={handlePlaceOrder}
            className="flex-1 h-14 bg-black text-white rounded-2xl font-[family-name:var(--font-manrope)] font-extrabold text-[1.0625rem] flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-50 disabled:active:scale-100 shadow-xl shadow-black/20"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-[3px] border-white/30 border-t-white rounded-full animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>Place Order</span>
                <span className="material-symbols-outlined text-[1.25rem]">rocket_launch</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
