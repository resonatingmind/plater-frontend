"use client";

import React from "react";
import Image from "next/image";
import { MenuItem } from "@/types/menu";
import { useCartStore } from "@/store/cartStore";

interface MenuItemCardProps {
  item: MenuItem;
  onClick?: (id: string) => void;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = React.memo(({ item, onClick }) => {
  const { items, addItem, updateQuantity } = useCartStore();
  const allCartItemsOfThisDish = items.filter((i) => i.menuItemId === item.id);
  const qty = allCartItemsOfThisDish.reduce((acc, i) => acc + i.quantity, 0);
  const firstCartItemId = allCartItemsOfThisDish[0]?.cartItemId;
  const isSoldOut = item.status === "SOLD_OUT";
  const hasCustomizations = item.customizationGroups && item.customizationGroups.length > 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSoldOut) return;
    
    if (hasCustomizations) {
      onClick?.(item.id);
      return;
    }

    addItem({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl || undefined,
      quantity: 1,
    });
  };

  const handleUpdateQty = (e: React.MouseEvent, newQty: number) => {
    e.stopPropagation();
    if (hasCustomizations && newQty > qty) {
      onClick?.(item.id);
      return;
    }
    if (firstCartItemId) {
      updateQuantity(firstCartItemId, newQty);
    }
  };

  const isNonVeg = item.foodType === "NON_VEG";

  return (
    <div
      onClick={() => onClick?.(item.id)}
      className={`flex gap-6 py-6 px-5 md:px-10 lg:px-16 bg-white transition-all cursor-pointer border-b border-[#f3f4f5]/60 ${isSoldOut ? "opacity-60 grayscale" : "hover:bg-[#f8f9fa] active:bg-[#f3f4f5]"}`}
    >
      {/* Text content */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-start gap-2 mb-1">
          {/* Veg/Non-Veg indicator */}
          <div
            className="w-3 h-3 rounded-[2px] mt-1 flex items-center justify-center flex-shrink-0"
            style={{ border: `1.5px solid ${isNonVeg ? "#C0392B" : "#2D6A4F"}` }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: isNonVeg ? "#C0392B" : "#2D6A4F" }}
            />
          </div>
          <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[1rem] text-black leading-tight truncate">
            {item.name}
          </h3>
        </div>

        <p className="font-[family-name:var(--font-inter)] text-[0.8125rem] text-[#76777d] leading-relaxed mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {!!item.calories && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#f3f4f5] rounded-lg text-[0.625rem] font-bold text-[#76777d] uppercase tracking-wider">
              🔥 {item.calories} CAL
            </span>
          )}
          {item.isBestseller && (
            <span className="inline-block bg-[#fff4ec] text-[#904d00] text-[0.625rem] font-bold px-2 py-0.5 rounded-lg uppercase tracking-wider">
              ⭐ Bestseller
            </span>
          )}
          {item.isSpicy && (
            <span className="inline-block bg-[#fef0ef] text-[#C0392B] text-[0.625rem] font-bold px-2 py-0.5 rounded-lg uppercase tracking-wider">
              SPICY 🌶️
            </span>
          )}
        </div>

        {/* Price */}
        <div className="mt-auto flex items-center gap-2">
          <span className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.0625rem] text-black">
            ₹{item.price}
          </span>
          {item.discountedPrice && (
            <span className="font-medium text-[0.875rem] text-[#76777d] line-through">
              ₹{item.discountedPrice}
            </span>
          )}
        </div>
      </div>

      {/* Image + Add Button */}
      <div className="relative w-28 flex-shrink-0 flex flex-col items-center">
        {item.imageUrl && (
          <div className="w-24 h-24 relative rounded-2xl overflow-hidden shadow-[0px_8px_20px_rgba(0,0,0,0.06)] bg-[#f3f4f5]">
            <Image 
              src={item.imageUrl} 
              alt={item.name} 
              width={120}
              height={120}
              className="object-cover transition-transform duration-500 hover:scale-110" 
            />
          </div>
        )}

        {/* Action button */}
        <div className={item.imageUrl ? "absolute -bottom-2 left-1/2 -translate-x-1/2" : "mt-2"}>
          {isSoldOut ? (
            <div className="px-3 h-8 bg-[#f3f4f5] rounded-xl flex items-center justify-center text-[0.6875rem] font-bold text-[#76777d] uppercase tracking-wider">
              Sold Out
            </div>
          ) : qty > 0 ? (
            <div
              className="w-[88px] h-9 rounded-xl flex items-center justify-between px-2 shadow-[0px_8px_20px_rgba(0,0,0,0.15)]"
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  // For simplicity in the menu card, we update the first instance
                  // or we can show it as separate items but here we just increment the first one.
                  if (firstCartItemId) updateQuantity(firstCartItemId, qty - 1);
                }}
                className="w-7 h-7 flex items-center justify-center text-white text-lg transition-transform active:scale-90"
              >
                −
              </button>
              <span className="font-bold text-[0.875rem] text-white">
                {qty}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (firstCartItemId) updateQuantity(firstCartItemId, qty + 1);
                }}
                className="w-7 h-7 flex items-center justify-center text-white text-lg transition-transform active:scale-90"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="px-6 h-9 bg-white rounded-xl shadow-[0px_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-center text-[0.8125rem] font-bold text-black border border-[#f3f4f5] active:scale-95 transition-all"
            >
              Add
              <span className="ml-1 text-[#fd8b00] text-lg font-normal">+</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
});

MenuItemCard.displayName = "MenuItemCard";
