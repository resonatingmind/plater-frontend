"use client";

import React, { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { CustomerDetails } from "@/components/checkout/CustomerDetails";
import { PaymentMethodSelector, PaymentMethod } from "@/components/checkout/PaymentMethodSelector";
import { PaymentSummary } from "@/components/checkout/PaymentSummary";
import { getRestaurantById } from "@/lib/menu";

export default function CheckoutPageClient() {
  const router = useRouter();
  const { 
    items, 
    tableName, 
    restaurantId,
    restaurantSlug,
    getSubtotal,
    clearCart
  } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [restaurant, setRestaurant] = useState<any>(null);

  React.useEffect(() => {
    if (restaurantId) {
      getRestaurantById(restaurantId).then(data => {
        setRestaurant(data);
        if (data && !data.acceptingOrders) {
          setError("This restaurant is currently not accepting orders.");
        }
      });
    }
  }, [restaurantId]);

  const subtotal = getSubtotal();
  const gst = 0; // GST is 0 for now as per design requirements
  const total = subtotal + gst;

  const handleBack = () => {
    router.back();
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    setError(null);

    if (restaurant && !restaurant.acceptingOrders) {
      setError("This restaurant is currently closed and not accepting orders. Cannot place order.");
      setIsProcessing(false);
      return;
    }
    
    // Capture details before clearing cart
    const tableNum = tableName || "Table";
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const method = paymentMethod === "upi" ? "ONLINE" : "COUNTER";
    const orderId = `#PLT-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      // Simulate API call or Payment gateway interaction
      // In a real app, this would create an order in the database and/or trigger a payment gateway
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear cart after moving to success screen
      clearCart();
      
      // Redirect to the order success page with details
      const params = new URLSearchParams({
        id: orderId,
        table: tableNum,
        count: itemCount.toString(),
        method: method
      });
      
      router.push(`/order/success?${params.toString()}`);
    } catch (err) {
      setError("Failed to process order. Please try again.");
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#f3f4f5]">
          <span className="material-symbols-outlined text-3xl text-[#76777d]">
            shopping_cart_off
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-manrope)] font-bold text-xl text-[#191c1d] mb-2">
          Your cart is empty
        </h2>
        <button 
          onClick={() => router.push(`/r/${restaurantId}`)}
          className="mt-4 text-black font-bold text-sm underline"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col font-[family-name:var(--font-inter)] select-none">
      {/* Header */}
      <header className="sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-[#f3f4f5]">
        <div className="w-full max-w-2xl mx-auto h-full flex items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#f3f4f5] transition-colors active:scale-90"
              disabled={isProcessing}
            >
              <span className="material-symbols-outlined text-[1.25rem] text-black font-bold">
                arrow_back
              </span>
            </button>
            <div className="flex flex-col">
              <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1rem] text-black leading-tight tracking-tight">
                Checkout
              </h1>
              <span className="font-[family-name:var(--font-inter)] font-medium text-[0.625rem] text-[#76777d] uppercase tracking-wider">
                Review and Pay
              </span>
            </div>
          </div>
          {/* <div className="px-3 py-1 bg-[#f3f4f5] rounded-full">
            <span className="text-[0.625rem] font-bold text-black uppercase tracking-wider">
              {tableName || "Table"}
            </span>
          </div> */}
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-grow w-full max-w-2xl mx-auto overflow-y-auto">
        {/* Error Message */}
        {error && (
          <div className="p-4 mx-5 mt-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
            <span className="material-symbols-outlined text-[1.25rem]">error</span>
            {error}
          </div>
        )}

        <OrderSummary items={items} total={total} />
        
        <CustomerDetails 
          name={customerName}
          phone={customerPhone}
          onNameChange={setCustomerName}
          onPhoneChange={setCustomerPhone}
        />
        
        <PaymentMethodSelector 
          selected={paymentMethod}
          onSelect={setPaymentMethod}
        />
        
        <PaymentSummary 
          subtotal={subtotal}
          gst={gst}
          total={total}
        />
      </main>

      {/* Sticky Bottom Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-[#f3f4f5] z-50">
        <div className="max-w-2xl mx-auto">
          <button
            disabled={isProcessing || items.length === 0 || (restaurant && !restaurant.acceptingOrders)}
            onClick={handlePlaceOrder}
            className="w-full h-14 bg-black text-white rounded-md font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] flex items-center justify-center gap-3 shadow-[0px_12px_32px_rgba(0,0,0,0.15)] active:scale-[0.98] transition-all disabled:bg-[#f3f4f5] disabled:text-[#a1a1a1] disabled:shadow-none cursor-pointer"
            style={{
              background: (!isProcessing && (!restaurant || restaurant.acceptingOrders)) ? "linear-gradient(135deg, #000000 0%, #131b2e 100%)" : ""
            }}
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Processing...</span>
              </div>
            ) : (
              <>
                <span>{paymentMethod === "upi" ? `Pay ₹${total.toFixed(2)}` : "Place Order"}</span>
                <span className="material-symbols-outlined text-[1.25rem]">
                  {paymentMethod === "upi" ? "account_balance_wallet" : "check_circle"}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
