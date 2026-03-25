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

  const tabStyle = (active: boolean): React.CSSProperties => ({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    textDecoration: "none",
    color: active ? "#191c1d" : "#76777d",
    transition: "color 0.2s",
  });

  return (
    <>
      <style>{`
        .menu-bottom-bar-inner { max-width: 448px; }
        @media (min-width: 768px) { .menu-bottom-bar-inner { max-width: 640px; } }
        @media (min-width: 1024px) { .menu-bottom-bar-inner { max-width: 720px; } }
        @media (min-width: 1280px) { .menu-bottom-bar-inner { max-width: 800px; } }
      `}</style>
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: 60,
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          className="menu-bottom-bar-inner"
          style={{ width: "100%", display: "flex", height: "100%" }}
        >
          <Link href={`/customer/menu/${restaurantSlug}`} style={tabStyle(isMenuActive)}>
            <div style={{ position: "relative" }}>
              {isMenuActive && (
                <div style={{ position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)", width: 20, height: 3, borderRadius: 2, background: "linear-gradient(135deg, #904d00 0%, #D4590A 100%)" }} />
              )}
              <span className="material-symbols-outlined" style={{ fontSize: "1.375rem", fontVariationSettings: isMenuActive ? "'FILL' 1" : "'FILL' 0" }}>restaurant_menu</span>
            </div>
            <span style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.5625rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Menu</span>
          </Link>

          <Link href={`/customer/menu/${restaurantSlug}/orders`} style={tabStyle(isOrdersActive)}>
            <div style={{ position: "relative" }}>
              {isOrdersActive && (
                <div style={{ position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)", width: 20, height: 3, borderRadius: 2, background: "linear-gradient(135deg, #904d00 0%, #D4590A 100%)" }} />
              )}
              <span className="material-symbols-outlined" style={{ fontSize: "1.375rem", fontVariationSettings: isOrdersActive ? "'FILL' 1" : "'FILL' 0" }}>receipt_long</span>
            </div>
            <span style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.5625rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>Orders</span>
          </Link>
        </div>
      </div>
    </>
  );
};
