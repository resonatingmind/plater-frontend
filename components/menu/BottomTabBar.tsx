"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface BottomTabBarProps {
  restaurantSlug: string;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ restaurantSlug }) => {
  const pathname = usePathname();

  const isMenuActive = pathname === `/customer/menu/${restaurantSlug}`;
  const isOrdersActive = pathname === `/customer/menu/${restaurantSlug}/orders`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 h-[60px] bg-white border-t border-black/[0.06] flex justify-center">
      <div className="w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] flex h-full">
        <Link
          href={`/customer/menu/${restaurantSlug}`}
          className={`flex-1 flex flex-col items-center justify-center gap-1 no-underline transition-colors duration-200 ${isMenuActive ? "text-[#191c1d]" : "text-[#76777d]"}`}
        >
          <div className="relative">
            {isMenuActive && (
              <div
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-[2px]"
                style={{ background: "linear-gradient(135deg, #904d00 0%, #D4590A 100%)" }}
              />
            )}
            <span
              className="material-symbols-outlined text-[1.375rem]"
              style={{ fontVariationSettings: isMenuActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              restaurant_menu
            </span>
          </div>
          <span className="font-[family-name:var(--font-inter)] text-[0.5625rem] font-semibold uppercase tracking-[0.08em]">
            Menu
          </span>
        </Link>

        <Link
          href={`/customer/menu/${restaurantSlug}/orders`}
          className={`flex-1 flex flex-col items-center justify-center gap-1 no-underline transition-colors duration-200 ${isOrdersActive ? "text-[#191c1d]" : "text-[#76777d]"}`}
        >
          <div className="relative">
            {isOrdersActive && (
              <div
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-[2px]"
                style={{ background: "linear-gradient(135deg, #904d00 0%, #D4590A 100%)" }}
              />
            )}
            <span
              className="material-symbols-outlined text-[1.375rem]"
              style={{ fontVariationSettings: isOrdersActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              receipt_long
            </span>
          </div>
          <span className="font-[family-name:var(--font-inter)] text-[0.5625rem] font-semibold uppercase tracking-[0.08em]">
            Orders
          </span>
        </Link>
      </div>
    </div>
  );
};
