"use client";

import React from "react";
import Image from "next/image";
import { MenuItem } from "@/types/menu";
import { useCartStore } from "@/store/cartStore";

interface MenuItemCardProps {
  item: MenuItem;
  onClick?: () => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onClick }) => {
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

  const isNonVeg = item.foodType === "NON_VEG";

  return (
    <div
      onClick={onClick}
      className={`flex gap-3 py-3.5 px-4 bg-white border-b border-black/[0.05] cursor-pointer transition-[background] duration-150 ${isSoldOut ? "opacity-60 grayscale" : ""}`}
    >
      {/* Text content */}
      <div className="flex-1 flex flex-col gap-1">
        <div className="flex items-center gap-1.5">
          {/* Veg/Non-Veg indicator */}
          <div
            className="w-2.5 h-2.5 rounded-[2px] flex items-center justify-center flex-shrink-0"
            style={{ border: `1.5px solid ${isNonVeg ? "#C0392B" : "#2D6A4F"}` }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: isNonVeg ? "#C0392B" : "#2D6A4F" }}
            />
          </div>
          <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[0.875rem] text-[#191c1d] m-0 leading-[1.3]">
            {item.name}
          </h3>
        </div>

        <p
          className="font-[family-name:var(--font-inter)] text-[0.6875rem] text-[#76777d] leading-[1.6] m-0 overflow-hidden"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical" as const,
          }}
        >
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          {item.calories && (
            <span className="inline-flex items-center gap-[3px] px-1.5 py-0.5 bg-[#f3f4f5] rounded-[6px] text-[0.5625rem] font-semibold text-[#76777d] font-[family-name:var(--font-inter)] uppercase tracking-[0.04em]">
              🔥 {item.calories} CAL
            </span>
          )}
          {item.isPopular && (
            <span className="inline-block bg-[#fff4ec] text-[#904d00] text-[0.5625rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-[0.04em] font-[family-name:var(--font-inter)]">
              BESTSELLER
            </span>
          )}
          {item.isSpicy && (
            <span className="inline-block bg-[#fef0ef] text-[#C0392B] text-[0.5625rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-[0.04em] font-[family-name:var(--font-inter)]">
              SPICY 🌶️
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-1.5 mt-1">
          <span className="font-[family-name:var(--font-manrope)] font-bold text-[0.9375rem] text-[#191c1d]">
            ₹{item.price}
          </span>
          {item.discountedPrice && (
            <span className="font-[family-name:var(--font-inter)] text-[0.75rem] text-[#76777d] line-through">
              ₹{item.discountedPrice}
            </span>
          )}
        </div>
      </div>

      {/* Image + Add Button */}
      <div className="relative w-[100px] flex-shrink-0">
        <div className="w-[88px] h-[88px] relative rounded-xl overflow-hidden shadow-[0px_2px_8px_rgba(25,28,29,0.08)]">
          <Image src={item.imageUrl || ""} alt={item.name} fill className="object-cover" />
        </div>

        {/* Action button */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
          {isSoldOut ? (
            <div className="w-[72px] h-7 bg-[#e1e3e4] rounded-lg flex items-center justify-center text-[0.625rem] font-bold text-[#76777d] uppercase font-[family-name:var(--font-inter)]">
              Sold Out
            </div>
          ) : qty > 0 ? (
            <div
              className="w-[84px] h-[30px] rounded-lg flex items-center justify-between px-2.5 shadow-[0px_4px_12px_rgba(19,27,46,0.25)]"
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              <button
                onClick={(e) => handleUpdateQty(e, qty - 1)}
                className="bg-transparent border-none text-white text-base font-medium cursor-pointer p-0"
              >
                −
              </button>
              <span className="font-[family-name:var(--font-inter)] text-[0.8125rem] font-bold text-white">
                {qty}
              </span>
              <button
                onClick={(e) => handleUpdateQty(e, qty + 1)}
                className="bg-transparent border-none text-white text-base font-medium cursor-pointer p-0"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="w-[72px] h-7 bg-white rounded-lg border-[1.5px] border-black/10 shadow-[0px_2px_8px_rgba(25,28,29,0.1)] flex items-center justify-center text-[0.75rem] font-semibold text-[#191c1d] cursor-pointer font-[family-name:var(--font-inter)] transition-transform duration-100"
            >
              Add +
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
