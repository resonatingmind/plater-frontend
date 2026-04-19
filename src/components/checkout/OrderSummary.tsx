"use client";

import React from "react";
import { CartItem } from "@/store/cartStore";

interface OrderSummaryProps {
  items: CartItem[];
  total: number;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({ items, total }) => {
  return (
    <div className="bg-white border-y border-[#f3f4f5] px-5 py-6">
      <h2 className="font-[family-name:var(--font-manrope)] font-bold text-[0.9375rem] text-[#191c1d] mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-[1.25rem]">receipt_long</span>
        Order Summary
      </h2>
      
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.cartItemId} className="flex justify-between items-start gap-4">
            <div className="flex-grow min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[0.875rem] text-black shrink-0">{item.quantity}x</span>
                <h3 className="font-medium text-[0.875rem] text-[#191c1d] truncate">
                  {item.name}
                </h3>
              </div>
              {item.customizations && item.customizations.length > 0 && (
                <p className="text-[0.6875rem] text-[#76777d] ml-7 mt-0.5">
                  {item.customizations.map(c => c.optionName).join(", ")}
                </p>
              )}
            </div>
            <span className="font-semibold text-[0.875rem] text-black whitespace-nowrap">
              ₹{(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-[#f3f4f5] flex justify-between items-center">
        <span className="text-[0.8125rem] font-bold text-[#76777d] uppercase tracking-wider">Amount to pay</span>
        <span className="font-[family-name:var(--font-manrope)] font-extrabold text-lg text-black">₹{total.toFixed(2)}</span>
      </div>
    </div>
  );
};
