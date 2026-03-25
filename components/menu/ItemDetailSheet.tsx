"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MenuItem, Restaurant } from "@/types/menu";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";

interface ItemDetailClientProps {
  item: MenuItem;
  restaurant: Restaurant;
}

export const ItemDetailClient: React.FC<ItemDetailClientProps> = ({
  item,
  restaurant,
}) => {
  const router = useRouter();
  const { addItem, updateQuantity, items } = useCartStore();
  
  const cartItem = items.find((i) => i.menuItemId === item.id);
  const [qty, setQty] = useState(cartItem?.quantity || 1);
  const [note, setNote] = useState("");

  const totalPrice = (item.discountedPrice || item.price) * qty;

  const handleAddToCart = () => {
    if (cartItem) {
        updateQuantity(item.id, qty);
    } else {
        addItem({
            menuItemId: item.id,
            name: item.name,
            price: item.discountedPrice || item.price,
            imageUrl: item.imageUrl || undefined,
            note: note || undefined
        });
        updateQuantity(item.id, qty);
    }
    router.back();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center",
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
      }}
    >
      {/* Responsive + Animation Styles */}
      <style>{`
        @keyframes sheetUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes fadeScale {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .item-sheet { max-width: 448px; border-radius: 1.5rem 1.5rem 0 0; animation: sheetUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); }
        @media (min-width: 768px) {
          .item-sheet {
            max-width: 520px;
            border-radius: 1.5rem;
            animation: fadeScale 0.3s ease;
            max-height: 85vh;
            margin-bottom: auto;
            margin-top: auto;
          }
        }
        @media (min-width: 1024px) {
          .item-sheet { max-width: 560px; }
        }
      `}</style>

      {/* Background click to go back */}
      <div 
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
        onClick={() => router.back()} 
      />

      <div
        className="item-sheet"
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          background: "#ffffff",
          overflow: "hidden",
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
        }}
      >

        {/* Handle */}
        <div style={{ width: "100%", display: "flex", justifyContent: "center", padding: "0.625rem 0" }}>
          <div style={{ width: 40, height: 4, background: "rgba(0,0,0,0.1)", borderRadius: 2 }} />
        </div>

        {/* Hero Image */}
        <div style={{ position: "relative", width: "100%", height: 240, flexShrink: 0 }}>
          <Image
            src={item.imageUrl || ""}
            alt={item.name}
            fill
            style={{ objectFit: "cover" }}
          />
          <button
            onClick={() => router.back()}
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              width: 40,
              height: 40,
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(12px)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
              cursor: "pointer",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.12)",
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "1.25rem", color: "#191c1d" }}>chevron_left</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            background: "#ffffff",
            borderRadius: "1.5rem 1.5rem 0 0",
            marginTop: -24,
            position: "relative",
            zIndex: 10,
            padding: "1.5rem 1.25rem 100px",
          }}
        >
          {/* Food type + tags */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <div
              style={{
                width: 12,
                height: 12,
                border: `1.5px solid ${item.foodType === "NON_VEG" ? "#C0392B" : "#2D6A4F"}`,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: item.foodType === "NON_VEG" ? "#C0392B" : "#2D6A4F",
                }}
              />
            </div>
            {item.isPopular && (
              <span
                style={{
                  background: "#fff4ec",
                  color: "#904d00",
                  fontSize: "0.5625rem",
                  fontWeight: 700,
                  padding: "0.125rem 0.5rem",
                  borderRadius: "9999px",
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.06em",
                }}
              >
                BESTSELLER
              </span>
            )}
          </div>

          <h1
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontWeight: 800,
              fontSize: "1.375rem",
              color: "#191c1d",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              margin: "0 0 0.5rem",
            }}
          >
            {item.name}
          </h1>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
            <span style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#191c1d" }}>₹{item.price}</span>
            {item.discountedPrice && (
              <span style={{ fontSize: "0.875rem", color: "#76777d", textDecoration: "line-through" }}>₹{item.discountedPrice}</span>
            )}
          </div>

          {item.calories && (
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginBottom: "1rem", color: "#76777d" }}>
              <span style={{ fontSize: "0.8125rem" }}>🔥</span>
              <span style={{ fontSize: "0.6875rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>{item.calories} CALORIES</span>
            </div>
          )}

          <p
            style={{
              fontSize: "0.8125rem",
              color: "#45464d",
              lineHeight: 1.7,
              margin: "0 0 2rem",
            }}
          >
            {item.description}
          </p>

          {/* Customization Groups */}
          {item.customizationGroups?.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "2rem" }}>
              {item.customizationGroups.map((group) => (
                <div key={group.id} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h3 style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", fontWeight: 700, fontSize: "0.8125rem", color: "#191c1d", margin: 0 }}>{group.name}</h3>
                    <span style={{ fontSize: "0.5625rem", color: "#76777d", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>
                      {group.required ? "Required" : "Optional"}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                    {group.options.map((option) => (
                      <button
                        key={option.id}
                        style={{
                          padding: "0.5rem 0.875rem",
                          borderRadius: "9999px",
                          border: option.isDefault ? "1.5px solid #904d00" : "1px solid rgba(0,0,0,0.1)",
                          background: option.isDefault ? "#fff4ec" : "#ffffff",
                          color: option.isDefault ? "#904d00" : "#45464d",
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        {option.name} {option.price > 0 && `+ ₹${option.price}`}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Special notes */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontFamily: "var(--font-manrope), Manrope, sans-serif", fontWeight: 700, fontSize: "0.8125rem", color: "#191c1d" }}>
              Special requests? (optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 140))}
              placeholder="Ex. Make it extra spicy, no onions etc."
              style={{
                width: "100%",
                height: 80,
                background: "#f3f4f5",
                borderRadius: "0.75rem",
                padding: "0.875rem",
                fontSize: "0.8125rem",
                border: "2px solid transparent",
                outline: "none",
                resize: "none",
                color: "#191c1d",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(19,27,46,0.15)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "transparent"; }}
            />
            <div style={{ textAlign: "right", fontSize: "0.5625rem", color: "#76777d" }}>
              {note.length}/140
            </div>
          </div>
        </div>

        {/* Sticky Bottom Bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "#ffffff",
            borderTop: "1px solid rgba(0,0,0,0.06)",
            padding: "0.875rem 1.25rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            zIndex: 20,
          }}
        >
          {/* Quantity Stepper */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#f3f4f5",
              borderRadius: "0.75rem",
              padding: "0 0.5rem",
              height: 48,
            }}
          >
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              style={{ width: 32, height: 32, background: "none", border: "none", fontSize: "1.125rem", color: "#191c1d", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              −
            </button>
            <span style={{ width: 32, textAlign: "center", fontSize: "0.875rem", fontWeight: 700, color: "#191c1d" }}>
              {qty}
            </span>
            <button
              onClick={() => setQty(qty + 1)}
              style={{ width: 32, height: 32, background: "none", border: "none", fontSize: "1.125rem", color: "#191c1d", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              +
            </button>
          </div>

          {/* Add Button */}
          <button
            onClick={handleAddToCart}
            style={{
              flex: 1,
              height: 48,
              background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)",
              color: "#ffffff",
              borderRadius: "0.875rem",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.375rem",
              boxShadow: "0px 12px 32px rgba(19,27,46,0.18)",
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontWeight: 700,
              fontSize: "0.875rem",
              transition: "opacity 0.15s, transform 0.15s",
            }}
          >
            Add to order · ₹{totalPrice}
            <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
