"use client";

import React from "react";
import { motion } from "framer-motion";

export type PaymentMethod = "upi" | "counter";

interface PaymentMethodSelectorProps {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({ 
  selected, 
  onSelect 
}) => {
  return (
    <div className="px-5 py-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-[1.25rem] text-[#191c1d]">payments</span>
        <h2 className="font-[family-name:var(--font-manrope)] font-bold text-[0.9375rem] text-[#191c1d]">
          Choose payment method
        </h2>
      </div>
      
      <div className="space-y-3">
        {/* UPI Option */}
        <button
          onClick={() => onSelect("upi")}
          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
            selected === "upi" 
              ? "border-black bg-black/[0.02]" 
              : "border-[#f3f4f5] bg-white"
          }`}
        >
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            selected === "upi" ? "border-black" : "border-[#e1e2e3]"
          }`}>
            {selected === "upi" && (
              <motion.div 
                layoutId="radio-dot"
                className="w-2.5 h-2.5 rounded-full bg-black" 
              />
            )}
          </div>
          <div className="flex-grow">
            <div className="font-bold text-[1rem] text-black">Pay Online</div>
            <div className="text-[0.75rem] text-[#76777d]">UPI, Card, Wallet (via secure gateway)</div>
          </div>
          <span className="material-symbols-outlined text-[1.5rem] text-[#191c1d]">qr_code_scanner</span>
        </button>
        
        {/* Counter Option */}
        <button
          onClick={() => onSelect("counter")}
          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
            selected === "counter" 
              ? "border-black bg-black/[0.02]" 
              : "border-[#f3f4f5] bg-white"
          }`}
        >
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            selected === "counter" ? "border-black" : "border-[#e1e2e3]"
          }`}>
            {selected === "counter" && (
              <motion.div 
                layoutId="radio-dot"
                className="w-2.5 h-2.5 rounded-full bg-black" 
              />
            )}
          </div>
          <div className="flex-grow">
            <div className="font-bold text-[1rem] text-black">Pay at Counter</div>
            <div className="text-[0.75rem] text-[#76777d]">Pay after your meal at the desk</div>
          </div>
          <span className="material-symbols-outlined text-[1.5rem] text-[#191c1d]">storefront</span>
        </button>
      </div>
    </div>
  );
};
