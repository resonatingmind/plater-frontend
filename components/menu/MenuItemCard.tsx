"use client";

import React from "react";
import Image from "next/image";
import { MenuItem } from "@/types/menu";
import { useCartStore } from "@/store/cartStore";

interface MenuItemCardProps {
  item: MenuItem;
  variant?: "horizontal" | "featured";
  onClick?: () => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  variant = "horizontal",
  onClick,
}) => {
  const { items, addItem, updateQuantity } = useCartStore();
  const cartItem = items.find((i) => i.menuItemId === item.id);
  const qty = cartItem?.quantity || 0;
  const isSoldOut = item.status === "SOLD_OUT";

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSoldOut) return;
    addItem({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl || undefined,
    });
  };

  const handleUpdateQty = (e: React.MouseEvent, newQty: number) => {
    e.stopPropagation();
    updateQuantity(item.id, newQty);
  };

  // ── Featured Variant ──
  if (variant === "featured") {
    return (
      <div
        onClick={onClick}
        style={{
          position: "relative",
          width: "100%",
          height: 180,
          overflow: "hidden",
          borderRadius: "1rem",
          margin: "0.5rem 0",
          cursor: "pointer",
          opacity: isSoldOut ? 0.6 : 1,
          filter: isSoldOut ? "grayscale(1)" : "none",
          boxShadow: "0px 4px 16px rgba(25,28,29,0.08)",
        }}
      >
        <Image src={item.imageUrl || ""} alt={item.name} fill style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)" }} />

        {/* Price badge */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(8px)",
            padding: "0.25rem 0.625rem",
            borderRadius: "9999px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <span style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", fontWeight: 700, fontSize: "0.8125rem", color: "#191c1d" }}>₹{item.price}</span>
        </div>

        {/* Bottom content */}
        <div style={{ position: "absolute", bottom: 0, left: 0, padding: "0.875rem", width: "100%" }}>
          {item.isPopular && (
            <span
              style={{
                display: "inline-block",
                background: "rgba(255,244,236,0.9)",
                color: "#904d00",
                fontSize: "0.5625rem",
                fontWeight: 700,
                padding: "0.125rem 0.5rem",
                borderRadius: "9999px",
                letterSpacing: "0.06em",
                textTransform: "uppercase" as const,
                marginBottom: "0.375rem",
                fontFamily: "var(--font-inter), Inter, sans-serif",
              }}
            >
              BESTSELLER
            </span>
          )}
          <h3 style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", fontWeight: 800, fontSize: "1.125rem", color: "#ffffff", lineHeight: 1.2, margin: 0 }}>
            {item.name}
          </h3>
          <p style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.6875rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", margin: "0.125rem 0 0" }}>
            {item.description}
          </p>
        </div>

        {isSoldOut && (
          <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(0,0,0,0.6)", color: "#ffffff", fontSize: "0.6rem", fontWeight: 700, padding: "0.25rem 0.5rem", borderRadius: 6, textTransform: "uppercase" as const, letterSpacing: "0.04em" }}>
            Sold Out
          </div>
        )}
      </div>
    );
  }

  // ── Horizontal Variant ──
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        gap: "0.75rem",
        padding: "0.875rem 1rem",
        background: "#ffffff",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
        cursor: "pointer",
        opacity: isSoldOut ? 0.6 : 1,
        filter: isSoldOut ? "grayscale(1)" : "none",
        transition: "background 0.15s",
      }}
    >
      {/* Text content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
          {/* Veg/Non-Veg indicator */}
          <div
            style={{
              width: 10,
              height: 10,
              border: `1.5px solid ${item.foodType === "NON_VEG" ? "#C0392B" : "#2D6A4F"}`,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: item.foodType === "NON_VEG" ? "#C0392B" : "#2D6A4F",
              }}
            />
          </div>
          <h3
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontWeight: 700,
              fontSize: "0.875rem",
              color: "#191c1d",
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            {item.name}
          </h3>
        </div>

        <p
          style={{
            fontFamily: "var(--font-inter), Inter, sans-serif",
            fontSize: "0.6875rem",
            color: "#76777d",
            lineHeight: 1.6,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical" as const,
            overflow: "hidden",
            margin: 0,
          }}
        >
          {item.description}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginTop: "0.125rem", flexWrap: "wrap" }}>
          {item.calories && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
                padding: "0.125rem 0.375rem",
                background: "#f3f4f5",
                borderRadius: 6,
                fontSize: "0.5625rem",
                fontWeight: 600,
                color: "#76777d",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                textTransform: "uppercase" as const,
                letterSpacing: "0.04em",
              }}
            >
              🔥 {item.calories} CAL
            </span>
          )}
          {item.isPopular && (
            <span
              style={{
                display: "inline-block",
                background: "#fff4ec",
                color: "#904d00",
                fontSize: "0.5625rem",
                fontWeight: 700,
                padding: "0.125rem 0.5rem",
                borderRadius: "9999px",
                textTransform: "uppercase" as const,
                letterSpacing: "0.04em",
                fontFamily: "var(--font-inter), Inter, sans-serif",
              }}
            >
              BESTSELLER
            </span>
          )}
          {item.isSpicy && (
            <span
              style={{
                display: "inline-block",
                background: "#fef0ef",
                color: "#C0392B",
                fontSize: "0.5625rem",
                fontWeight: 700,
                padding: "0.125rem 0.5rem",
                borderRadius: "9999px",
                textTransform: "uppercase" as const,
                letterSpacing: "0.04em",
                fontFamily: "var(--font-inter), Inter, sans-serif",
              }}
            >
              SPICY 🌶️
            </span>
          )}
        </div>

        {/* Price */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginTop: "0.25rem" }}>
          <span style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#191c1d" }}>₹{item.price}</span>
          {item.discountedPrice && (
            <span style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.75rem", color: "#76777d", textDecoration: "line-through" }}>₹{item.discountedPrice}</span>
          )}
        </div>
      </div>

      {/* Image + Add Button */}
      <div style={{ position: "relative", width: 100, flexShrink: 0 }}>
        <div
          style={{
            width: 88,
            height: 88,
            position: "relative",
            borderRadius: "0.75rem",
            overflow: "hidden",
            boxShadow: "0px 2px 8px rgba(25,28,29,0.08)",
          }}
        >
          <Image src={item.imageUrl || ""} alt={item.name} fill style={{ objectFit: "cover" }} />
        </div>

        {/* Action button */}
        <div style={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)" }}>
          {isSoldOut ? (
            <div
              style={{
                width: 72,
                height: 28,
                background: "#e1e3e4",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.625rem",
                fontWeight: 700,
                color: "#76777d",
                textTransform: "uppercase" as const,
                fontFamily: "var(--font-inter), Inter, sans-serif",
              }}
            >
              Sold Out
            </div>
          ) : qty > 0 ? (
            <div
              style={{
                width: 84,
                height: 30,
                background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 0.625rem",
                boxShadow: "0px 4px 12px rgba(19,27,46,0.25)",
              }}
            >
              <button
                onClick={(e) => handleUpdateQty(e, qty - 1)}
                style={{ background: "none", border: "none", color: "#ffffff", fontSize: "1rem", fontWeight: 500, cursor: "pointer", padding: 0 }}
              >
                −
              </button>
              <span
                style={{ fontFamily: "var(--font-inter), Inter, sans-serif", fontSize: "0.8125rem", fontWeight: 700, color: "#ffffff" }}
              >
                {qty}
              </span>
              <button
                onClick={(e) => handleUpdateQty(e, qty + 1)}
                style={{ background: "none", border: "none", color: "#ffffff", fontSize: "1rem", fontWeight: 500, cursor: "pointer", padding: 0 }}
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              style={{
                width: 72,
                height: 28,
                background: "#ffffff",
                borderRadius: 8,
                border: "1.5px solid rgba(0,0,0,0.1)",
                boxShadow: "0px 2px 8px rgba(25,28,29,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "#191c1d",
                cursor: "pointer",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                transition: "transform 0.1s",
              }}
            >
              Add +
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
