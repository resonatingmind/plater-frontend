"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface BottomTabBarProps {
  restaurantId?: string | null;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ restaurantId }) => {
  const pathname = usePathname();

  const isMenuActive = restaurantId ? pathname.startsWith(`/r/${restaurantId}`) && !pathname.includes('/orders') : false;
  const isOrdersActive = pathname === "/my-orders" || pathname.startsWith("/order/");

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-[64px] bg-white/80 backdrop-blur-xl border-t border-[rgba(0,0,0,0.04)] flex justify-center pb-safe">
      <div className="w-full max-w-2xl flex h-full">
        <Link
          href={restaurantId ? `/r/${restaurantId}` : "/"}
          className={`flex-1 flex flex-col items-center justify-center gap-1 no-underline transition-all duration-300 ${isMenuActive ? "text-black" : "text-[#76777d]"} ${!restaurantId && "opacity-40 pointer-events-none"}`}
        >
          <div className="relative">
            {isMenuActive && (
              <div
                className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full bg-[#fd8b00]"
              />
            )}
            <span
              className="material-symbols-outlined text-[1.5rem]"
              style={{ fontVariationSettings: isMenuActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              restaurant_menu
            </span>
          </div>
          <span className="font-[family-name:var(--font-inter)] text-[0.625rem] font-bold uppercase tracking-wider">
            Menu
          </span>
        </Link>

        <Link
          href={`/my-orders`}
          className={`flex-1 flex flex-col items-center justify-center gap-1 no-underline transition-all duration-300 ${isOrdersActive ? "text-black" : "text-[#76777d]"}`}
        >
          <div className="relative">
            {isOrdersActive && (
              <div
                className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full bg-[#fd8b00]"
              />
            )}
            <span
              className="material-symbols-outlined text-[1.5rem]"
              style={{ fontVariationSettings: isOrdersActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              receipt_long
            </span>
          </div>
          <span className="font-[family-name:var(--font-inter)] text-[0.625rem] font-bold uppercase tracking-wider">
            Orders
          </span>
        </Link>
      </div>
    </div>
  );
};
