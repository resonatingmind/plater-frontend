"use client";

import React from "react";

interface PaymentSummaryProps {
  subtotal: number;
  gst: number;
  total: number;
}

export const PaymentSummary: React.FC<PaymentSummaryProps> = ({ subtotal, gst, total }) => {
  return (
    <div className="px-5 py-8 mb-32">
       <div className="bg-[#f3f4f5] rounded-3xl p-6 space-y-4">
        <div className="flex justify-between items-center text-[0.875rem]">
          <span className="text-[#76777d] font-medium">Subtotal</span>
          <span className="font-bold text-black">₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center text-[0.875rem] pb-4">
          <span className="text-[#76777d] font-medium">GST (0%)</span>
          <span className="font-bold text-black">₹{gst.toFixed(2)}</span>
        </div>
        <div className="pt-2 flex justify-between items-center border-t border-[#e1e2e3]">
          <span className="font-[family-name:var(--font-manrope)] font-extrabold text-lg text-black uppercase tracking-tight">
            Total
          </span>
          <span className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl text-black">
            ₹{total.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};
