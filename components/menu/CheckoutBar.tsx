"use client";

import React from "react";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";

interface CheckoutBarProps {
  restaurantSlug: string;
}

export const CheckoutBar: React.FC<CheckoutBarProps> = ({ restaurantSlug }) => {
  const { getItemCount, getSubtotal } = useCartStore();

  const itemCount = getItemCount();
  const subtotal = getSubtotal();

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-[68px] left-4 right-4 z-[45] flex justify-center animate-[slideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(80px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      <div className="w-full max-w-[416px] md:max-w-[608px] lg:max-w-[688px] xl:max-w-[768px]">
        <Link
          href={`/customer/menu/${restaurantSlug}/cart`}
          className="flex items-center justify-between h-14 rounded-2xl px-5 no-underline transition-transform duration-150"
          style={{
            background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)",
            boxShadow: "0px 12px 32px rgba(19,27,46,0.25)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-[#904d00] flex items-center justify-center">
              <span className="font-[family-name:var(--font-inter)] text-[0.75rem] font-bold text-white">
                {itemCount}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-inter)] text-[0.5625rem] font-semibold text-white/50 uppercase tracking-[0.1em]">
                ITEMS ADDED
              </span>
              <span className="font-[family-name:var(--font-manrope)] text-[0.9375rem] font-bold text-white">
                ₹{subtotal}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-[family-name:var(--font-inter)] text-[0.8125rem] font-semibold text-white">
              View cart
            </span>
            <span className="material-symbols-outlined text-[1rem] text-white">arrow_forward</span>
          </div>
        </Link>
      </div>
    </div>
  );
};
