"use client";

import React, { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { useRouter, useParams } from "next/navigation";
import { getRestaurantById } from "@/lib/menu";
import apiClient from "@/services/apiClient";

import { Navbar } from "@/components/menu/Navbar";
import { EmptyState } from "@/components/menu/EmptyState";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { loadRazorpayScript } from "@/lib/razorpay";

export default function CheckoutPageClient() {

  const router = useRouter();
  const params = useParams();
  const resIdFromParams = params.restaurantId as string;
  
  const { 
    items, 
    restaurantId,
    restaurantName: storeRestaurantName,
    tableToken,
    tableName,
    getSubtotal,
    clearCart,
    updateQuantity,
    removeItem
  } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "UPI">("CASH");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [restaurant, setRestaurant] = useState<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const idToUse = resIdFromParams || restaurantId;
    if (idToUse) {
      getRestaurantById(idToUse).then(data => {
        setRestaurant(data);
        if (data && !data.acceptingOrders) {
          setError("This restaurant is currently not accepting orders.");
        }
      });
    }
  }, [resIdFromParams, restaurantId, mounted]);

  if (!mounted) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-4 border-zinc-200 border-t-black rounded-full animate-spin" />
      </div>
    );
  }

  const subtotal = getSubtotal();

  const handlePlaceOrder = async () => {
    if (isProcessing) return;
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
        tableId: tableToken && tableToken !== "anonymous" ? tableToken : null,
        items: items.map(i => ({ itemId: i.menuItemId, quantity: i.quantity })),
        paymentMethod: paymentMethod,
      };

      const publicId = restaurant?.slug || resIdFromParams;
      const res = await apiClient.post(`/guest/restaurant/${publicId}/order`, payload);
      const data = res.data.data;
      
      useCartStore.getState().addOrderToHistory({
        orderId: data.orderId,
        orderNumber: data.orderNumber,
        restaurantId: restaurant?.id || restaurantId || "",
        restaurantSlug: publicId || "",
        restaurantName: restaurant?.name || storeRestaurantName || "Restaurant",
        tableName: (tableName && tableName !== "Table") ? tableName : "",
        totalAmount: subtotal,
        itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
        createdAt: new Date().toISOString(),
        status: data.status || "NOT_ACCEPTED",
      });
      
      if (paymentMethod === "UPI") {
        try {
          const rzpLoading = await loadRazorpayScript();
          if (!rzpLoading) {
            setError("Failed to load payment gateway. Please check your connection.");
            setIsProcessing(false);
            return;
          }

          // Create Razorpay order
          const paymentRes = await apiClient.post('/payment/create-order', { orderId: data.orderId });
          const { razorpayOrderId, amount, currency, keyId } = paymentRes.data;

          const options = {
            key: keyId,
            amount: amount,
            currency: currency,
            name: restaurant?.name || storeRestaurantName || "Plater",
            description: "Order Payment",
            order_id: razorpayOrderId,
            handler: async function (response: any) {
              try {
                setIsProcessing(true);
                await apiClient.post('/payment/verify', {
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  internalOrderId: data.orderId
                });
                
                clearCart();
                router.push(`/order/${data.orderId}`);
              } catch (verifyErr) {
                setError("Payment verification failed. Please contact the restaurant.");
                setIsProcessing(false);
              }
            },
            modal: {
              ondismiss: function() {
                setIsProcessing(false);
              }
            },
            theme: {
              color: "#000000"
            },
            method: {
              upi: true,
              card: false,
              netbanking: false,
              wallet: false
            }
          };

          const rzp = new (window as any).Razorpay(options);
          rzp.open();
          return;
        } catch (rzpErr: any) {
          setError(rzpErr?.response?.data?.message || "Failed to initiate payment.");
          setIsProcessing(false);
          return;
        }
      }

      clearCart();
      router.push(`/order/${data.orderId}`);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to process order. Please try again.");
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col">
        <Navbar showBackButton />
        <main className="flex-grow flex items-center justify-center p-6">
          <EmptyState 
            title="Your cart is empty"
            description="Looks like you haven't added anything to your cart yet. Discover our delicious menu items and start ordering!"
            icon="shopping_basket"
            actionLabel="Return to Menu"
            onAction={() => router.push(`/r/${resIdFromParams}`)}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col font-[family-name:var(--font-inter)] select-none selection:bg-[#fd8b00]/20">
      <Navbar showBackButton />


      <main className="flex-grow w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto overflow-y-auto pb-32">
        {/* Error State */}
        {error && (
          <div className="mx-5 mt-4 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <span className="material-symbols-outlined text-[1.25rem] text-red-600">error</span>
            <div className="flex-1">
              <h4 className="text-sm font-[family-name:var(--font-manrope)] font-bold text-red-900 mb-0.5">Order Error</h4>
              <p className="text-xs text-red-700 leading-relaxed font-[family-name:var(--font-inter)]">{error}</p>
            </div>
          </div>
        )}

        {/* Order Items Section */}
        <div className="px-5 pt-6 pb-2">
          {tableName && tableName !== "anonymous" && tableName !== "Table" && (
            <div className="flex items-center gap-3 mb-6 bg-white p-4 rounded-2xl border border-[rgba(0,0,0,0.04)] shadow-sm">
              <div className="w-10 h-10 bg-zinc-900 text-white rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-[1.25rem]">nest_remote</span>
              </div>
              <div>
                 <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-widest block leading-none mb-1 font-[family-name:var(--font-inter)]">Ordering for</span>
                 <span className="text-sm font-black text-black font-[family-name:var(--font-manrope)]">{tableName}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-4">
            <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.125rem] text-black tracking-tight flex items-center gap-2 uppercase">
              Order Summary
            </h2>
            <span className="font-bold text-[0.625rem] text-[#76777d] tracking-[0.05em] uppercase bg-[#f3f4f5] px-2 py-1 rounded-md">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          
          <div className="bg-white rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] overflow-hidden">
            <div className="divide-y divide-[rgba(0,0,0,0.04)]">
              {items.map((item) => (
                <div key={item.cartItemId} className="p-4 flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="text-sm font-bold text-[#191c1d] truncate font-[family-name:var(--font-manrope)]">{item.name}</h3>
                    </div>
                    <p className="text-[0.8125rem] font-semibold text-black/40 font-[family-name:var(--font-inter)]">₹{item.price.toFixed(2)}</p>
                    <button 
                      onClick={() => removeItem(item.cartItemId)} 
                      className="text-[0.6875rem] text-red-500 font-bold mt-2 uppercase tracking-wider hover:opacity-70 transition-opacity font-[family-name:var(--font-inter)]"
                    >
                      Remove
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-3 bg-[#f8f9fa] rounded-xl p-1 border border-[rgba(0,0,0,0.02)]">
                    <button 
                      onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)} 
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm border border-[rgba(0,0,0,0.05)] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[1rem] text-black font-bold">remove</span>
                    </button>
                    <span className="text-[0.875rem] font-extrabold w-5 text-center text-black font-[family-name:var(--font-manrope)]">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)} 
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm border border-[rgba(0,0,0,0.05)] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[1rem] text-black font-bold">add</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#fafbfc] px-4 py-4 flex items-center justify-between border-t border-[rgba(0,0,0,0.04)]">
              <span className="text-sm font-semibold text-[#76777d] font-[family-name:var(--font-inter)]">Total Amount</span>
              <span className="text-[1.125rem] font-black text-black font-[family-name:var(--font-manrope)]">₹{subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Add More Button */}
        <div className="px-5 mt-2">
          <button 
            onClick={() => router.push(`/r/${resIdFromParams}`)}
            className="w-full group bg-white border border-[rgba(0,0,0,0.08)] text-black font-bold text-sm py-3.5 rounded-2xl shadow-sm flex items-center gap-2 justify-center active:scale-[0.98] transition-all hover:bg-[#f8f9fa] font-[family-name:var(--font-manrope)]"
          >
            <span className="material-symbols-outlined text-[1.125rem] group-hover:rotate-90 transition-transform">add</span>
            Add more items
          </button>
        </div>

        {/* Payment Methods Section */}
        <div className="px-5 mt-8">
          <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.125rem] text-black tracking-tight mb-4 flex items-center gap-2 uppercase">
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
                  <span className="block text-sm font-bold text-[#191c1d] font-[family-name:var(--font-manrope)]">Pay at Counter</span>
                  <span className="block text-[0.6875rem] font-semibold text-[#76777d] font-[family-name:var(--font-inter)]">Cash or Card at restaurant</span>
                </div>
              </div>
              {paymentMethod === "CASH" && (
                <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-[1rem] font-bold">check</span>
                </div>
              )}
            </button>

            <button 
              disabled={true}
              className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-200 border-[rgba(0,0,0,0.04)] bg-white opacity-50 cursor-not-allowed`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === "UPI" ? "bg-black text-white" : "bg-[#f3f4f5] text-[#76777d]"}`}>
                  <span className="material-symbols-outlined text-[1.25rem]">qr_code_scanner</span>
                </div>
                <div className="text-left">
                  <span className="block text-sm font-bold text-[#191c1d] font-[family-name:var(--font-manrope)]">Online Payment (UPI)</span>
                  <span className="block text-[0.6875rem] font-semibold text-[#76777d] font-[family-name:var(--font-inter)]">Coming Soon</span>
                </div>
              </div>
              <div className="px-2 py-0.5 rounded bg-zinc-100 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                Soon
              </div>
            </button>
          </div>
        </div>
      </main>

      {/* Primary Sticky Bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/95 backdrop-blur-md border-t border-[rgba(0,0,0,0.04)] z-50 shadow-[0px_-12px_32px_rgba(0,0,0,0.08)]">
        <div className="max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto flex items-center gap-4">
          <div className="flex flex-col flex-shrink-0">
             <span className="text-[0.625rem] font-bold text-[#76777d] uppercase tracking-wider font-[family-name:var(--font-inter)]">Total Payable</span>
             <span className="text-[1.25rem] font-black text-black leading-none font-[family-name:var(--font-manrope)]">₹{subtotal.toFixed(2)}</span>
          </div>
          
          <button
            disabled={isProcessing || !restaurant || !restaurant.acceptingOrders}
            onClick={handlePlaceOrder}
            className="flex-1 h-14 bg-black text-white rounded-2xl font-[family-name:var(--font-manrope)] font-extrabold text-[1.0625rem] flex items-center justify-center gap-3 active:scale-[0.98] transition-all disabled:opacity-50 disabled:active:scale-100 shadow-xl shadow-black/20 cursor-pointer disabled:cursor-not-allowed"
            style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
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
      
      <div className="h-[80px]" />
    </div>
  );
}
