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
    <div
      style={{
        position: "fixed",
        bottom: 68,
        left: 16,
        right: 16,
        zIndex: 45,
        animation: "slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(80px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
      <Link
        href={`/customer/menu/${restaurantSlug}/cart`}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 56,
          background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)",
          borderRadius: "1rem",
          padding: "0 1.25rem",
          boxShadow: "0px 12px 32px rgba(19,27,46,0.25)",
          textDecoration: "none",
          transition: "transform 0.15s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#904d00",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "#ffffff" }}>
              {itemCount}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.5625rem", fontWeight: 600, color: "rgba(255,255,255,0.5)", textTransform: "uppercase" as const, letterSpacing: "0.1em" }}>
              ITEMS ADDED
            </span>
            <span style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", fontSize: "0.9375rem", fontWeight: 700, color: "#ffffff" }}>
              ₹{subtotal}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
          <span style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.8125rem", fontWeight: 600, color: "#ffffff" }}>
            View cart
          </span>
          <span className="material-symbols-outlined" style={{ fontSize: "1rem", color: "#ffffff" }}>arrow_forward</span>
        </div>
      </Link>
    </div>
  );
};
