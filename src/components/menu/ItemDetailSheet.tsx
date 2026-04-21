"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MenuItem, Restaurant } from "@/types/menu";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";

interface ItemDetailClientProps {
  item: MenuItem;
  restaurant: Restaurant;
  onClose?: () => void;
}

export const ItemDetailClient: React.FC<ItemDetailClientProps> = ({
  item,
  restaurant,
  onClose,
}) => {
  const router = useRouter();
  const { addItem, updateQuantity, items } = useCartStore();

  const cartItem = items.find((i) => i.menuItemId === item.id);
  const [qty, setQty] = useState(cartItem?.quantity || 1);
  const [note, setNote] = useState("");

  const totalPrice = (item.discountedPrice || item.price) * qty;

  const handleAddToCart = () => {
    if (cartItem) {
      updateQuantity(cartItem.cartItemId, qty);
    } else {
      addItem({
        menuItemId: item.id,
        name: item.name,
        price: item.discountedPrice || item.price,
        imageUrl: item.imageUrl || undefined,
        note: note || undefined,
        quantity: qty,
      });
    }
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  const isNonVeg = item.foodType === "NON_VEG";

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 flex flex-col justify-end items-center font-[family-name:var(--font-inter)]">
      {/* Animation Styles */}
      <style>{`
        @keyframes sheetUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes fadeScale {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .item-sheet {
          max-width: 448px;
          border-radius: 1.5rem 1.5rem 0 0;
          animation: sheetUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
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
        className="absolute inset-0 z-0"
        onClick={() => {
          if (onClose) onClose();
          else router.back();
        }}
      />

      <div
        className="item-sheet relative z-10 w-full bg-white overflow-hidden max-h-[92vh] flex flex-col"
      >
        {/* Handle */}
        <div className="w-full flex justify-center py-2.5">
          <div className="w-10 h-1 bg-black/10 rounded-sm" />
        </div>

        <div className={`relative w-full ${item.imageUrl ? 'h-[240px]' : 'h-[140px] bg-[#131b2e]'} flex-shrink-0`}>
          {item.imageUrl && (
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              unoptimized={true}
              className="object-cover"
            />
          )}
          <button
            onClick={() => {
              if (onClose) onClose();
              else router.back();
            }}
            className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-[12px] rounded-full flex items-center justify-center border-none cursor-pointer shadow-[0px_4px_12px_rgba(0,0,0,0.12)]"
          >
            <span className="material-symbols-outlined text-[1.25rem] text-[#191c1d]">chevron_left</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          className="flex-1 overflow-y-auto bg-white rounded-[1.5rem_1.5rem_0_0] relative z-10 px-5 pb-[100px]"
          style={{ marginTop: -24, paddingTop: "1.5rem" }}
        >
          {/* Food type + tags */}
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-3 h-3 rounded-[2px] flex items-center justify-center flex-shrink-0"
              style={{ border: `1.5px solid ${isNonVeg ? "#C0392B" : "#2D6A4F"}` }}
            >
              <div
                className="w-[7px] h-[7px] rounded-full"
                style={{ background: isNonVeg ? "#C0392B" : "#2D6A4F" }}
              />
            </div>
            {item.isBestseller && (
              <span className="bg-[#fff4ec] text-[#904d00] text-[0.5625rem] font-bold px-2 py-0.5 rounded-full uppercase tracking-[0.06em]">
                ⭐ Bestseller
              </span>
            )}
          </div>

          <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.375rem] text-[#191c1d] leading-[1.2] tracking-[-0.02em] mb-2">
            {item.name}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="font-[family-name:var(--font-manrope)] font-bold text-[1.125rem] text-[#191c1d]">₹{item.price}</span>
            {item.discountedPrice && (
              <span className="text-[0.875rem] text-[#76777d] line-through">₹{item.discountedPrice}</span>
            )}
          </div>

          {!!item.calories && (
            <div className="flex items-center gap-1.5 mb-4 text-[#76777d]">
              <span className="text-[0.8125rem]">🔥</span>
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em]">{item.calories} CALORIES</span>
            </div>
          )}

          <p className="text-[0.8125rem] text-[#45464d] leading-[1.7] mb-8">
            {item.description}
          </p>

          {/* Customization Groups */}
          {item.customizationGroups?.length > 0 && (
            <div className="flex flex-col gap-6 mb-8">
              {item.customizationGroups.map((group) => (
                <div key={group.id} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[0.8125rem] text-[#191c1d] m-0">{group.name}</h3>
                    <span className="text-[0.5625rem] text-[#76777d] font-bold uppercase tracking-[0.08em]">
                      {group.required ? "Required" : "Optional"}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.options.map((option) => (
                      <button
                        key={option.id}
                        className="px-3.5 py-2 rounded-full text-[0.75rem] font-medium cursor-pointer transition-all duration-150"
                        style={{
                          border: option.isDefault ? "1.5px solid #904d00" : "1px solid rgba(0,0,0,0.1)",
                          background: option.isDefault ? "#fff4ec" : "#ffffff",
                          color: option.isDefault ? "#904d00" : "#45464d",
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
          <div className="flex flex-col gap-2 mt-4">
            <label className="font-[family-name:var(--font-manrope)] font-bold text-[0.8125rem] text-[#191c1d]">
              Special requests? (optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 140))}
              placeholder="Ex. Make it extra spicy, no onions etc."
              className="w-full h-20 bg-[#f3f4f5] rounded-xl p-3.5 text-[0.8125rem] border-2 border-transparent outline-none resize-none text-[#191c1d] font-[family-name:var(--font-inter)] transition-[border-color] duration-200 box-border focus:border-[rgba(19,27,46,0.15)] placeholder:text-[#a1a1a1]"
            />
            <div className="text-right text-[0.5625rem] text-[#76777d]">
              {note.length}/140
            </div>
          </div>
        </div>

        {/* Sticky Bottom Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-black/[0.06] px-5 py-3.5 flex items-center gap-3 z-20">
          {/* Quantity Stepper */}
          <div className="flex items-center bg-[#f3f4f5] rounded-xl px-2 h-12">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-8 h-8 bg-transparent border-none text-[1.125rem] text-[#191c1d] cursor-pointer flex items-center justify-center"
            >
              −
            </button>
            <span className="w-8 text-center text-[0.875rem] font-bold text-[#191c1d]">
              {qty}
            </span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-8 h-8 bg-transparent border-none text-[1.125rem] text-[#191c1d] cursor-pointer flex items-center justify-center"
            >
              +
            </button>
          </div>

          {/* Add Button */}
          <button
            onClick={handleAddToCart}
            className="flex-1 h-12 text-white rounded-[0.875rem] border-none cursor-pointer flex items-center justify-center gap-1.5 shadow-[0px_12px_32px_rgba(19,27,46,0.18)] font-[family-name:var(--font-manrope)] font-bold text-[0.875rem] transition-[opacity,transform] duration-150"
            style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
          >
            Add to order · ₹{totalPrice}
            <span className="material-symbols-outlined text-[1rem]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
