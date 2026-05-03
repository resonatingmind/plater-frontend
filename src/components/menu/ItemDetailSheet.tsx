"use client";

import React, { useState, useEffect } from "react";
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
  const [isClosing, setIsClosing] = useState(false);

  const totalPrice = (item.discountedPrice || item.price) * qty;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      if (onClose) onClose();
      else router.back();
    }, 300);
  };

  const handleAddToCart = () => {
    if (cartItem) {
      updateQuantity(cartItem.cartItemId, qty);
    } else {
      addItem({
        menuItemId: item.id,
        name: item.name,
        price: item.discountedPrice || item.price,
        imageUrl: item.imageUrl || undefined,
        quantity: qty,
      });
    }
    handleClose();
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const isNonVeg = item.foodType === "NON_VEG";

  return (
    <div 
      className={`fixed inset-0 z-[100] flex flex-col justify-end items-center font-[family-name:var(--font-inter)] transition-all duration-300 ${isClosing ? 'bg-black/0' : 'bg-black/60 backdrop-blur-[2px]'}`}
    >
      <style>{`
        @keyframes sheetUp {
          from { transform: translateY(100%); opacity: 0.5; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes sheetDown {
          from { transform: translateY(0); opacity: 1; }
          to { transform: translateY(100%); opacity: 0; }
        }
        @keyframes fadeScale {
          from { transform: translate(-50%, -45%) scale(0.95); opacity: 0; }
          to { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }
        @keyframes fadeScaleExit {
           from { transform: translate(-50%, -50%) scale(1); opacity: 1; }
           to { transform: translate(-50%, -45%) scale(0.95); opacity: 0; }
        }
        
        .item-sheet {
          max-width: 100%;
          border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
          animation: ${isClosing ? 'sheetDown' : 'sheetUp'} 0.4s cubic-bezier(0.32, 0.72, 0, 1) forwards;
          box-shadow: 0 -10px 40px rgba(0,0,0,0.1);
        }
        
        @media (min-width: 768px) {
          .item-sheet {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            max-width: 480px;
            width: 90%;
            border-radius: var(--radius-xl);
            animation: ${isClosing ? 'fadeScaleExit' : 'fadeScale'} 0.3s cubic-bezier(0.32, 0.72, 0, 1) forwards;
            max-height: 85vh;
            margin: 0;
          }
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.05);
          border-radius: 10px;
        }
      `}</style>

      {/* Background click to close */}
      <div
        className="absolute inset-0 z-0"
        onClick={handleClose}
      />

      <div
        className="item-sheet relative z-10 w-full bg-white overflow-hidden max-h-[95vh] flex flex-col"
      >
        <div className="w-full md:hidden flex justify-center py-3 absolute top-0 z-20">
          <div className="w-12 h-1.5 bg-black/10 rounded-full" />
        </div>

        {/* Hero Section: Image with Controls */}
        <div className={`relative w-full ${item.imageUrl ? 'h-[320px] md:h-[380px]' : 'h-[280px] md:h-[340px] bg-[#f3f4f6]'} flex-shrink-0 group overflow-hidden`}>
          {item.imageUrl ? (
            <>
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                unoptimized={true}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              {/* Dots Pattern */}
              <div 
                className="absolute inset-0 opacity-[0.03]" 
                style={{ 
                  backgroundImage: `radial-gradient(#000 1.5px, transparent 1.5px)`,
                  backgroundSize: '24px 24px'
                }} 
              />
              {/* Center Logo */}
              <div className="relative flex flex-col items-center gap-3 animate-in fade-in zoom-in duration-700">
                <img 
                  src="/Circular-favicon.png" 
                  alt="Plater" 
                  className="w-16 h-16 object-contain opacity-80" 
                />
                <span className="text-black/20 font-black text-2xl tracking-[0.2em] uppercase ml-1">PLATER</span>
              </div>
            </div>
          )}
          
          <button
            onClick={handleClose}
            className="absolute top-6 left-6 w-11 h-11 bg-white/90 backdrop-blur-xl shadow-2xl rounded-full flex items-center justify-center border-none cursor-pointer active:scale-90 transition-all z-20 group/btn"
          >
            <span className="material-symbols-outlined text-[1.5rem] text-[#191c1d] group-hover/btn:-translate-x-0.5 transition-transform font-bold">chevron_left</span>
          </button>
        </div>

        {/* Content Section */}
        <div
          className="flex-1 overflow-y-auto custom-scrollbar bg-white relative z-10 px-6 pt-6 pb-[120px]"
        >
          {/* Tags Row */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${isNonVeg ? "bg-red-50 border-red-500/10 text-red-700" : "bg-green-50 border-green-500/10 text-green-700"}`}
            >
              <div
                className="w-3.5 h-3.5 rounded-[4px] flex items-center justify-center flex-shrink-0"
                style={{ border: `1.5px solid ${isNonVeg ? "#C0392B" : "#2D6A4F"}` }}
              >
                <div
                  className="w-[7px] h-[7px] rounded-full"
                  style={{ background: isNonVeg ? "#C0392B" : "#2D6A4F" }}
                />
              </div>
              <span className="text-[0.7rem] font-black uppercase tracking-wider">
                {isNonVeg ? "Non-Veg" : "Veg"}
              </span>
            </div>
            
            {item.isBestseller && (
              <span className="bg-[#FFF8F1] border border-[#fd8b00]/10 text-[#904d00] text-[0.7rem] font-black px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                <span className="material-symbols-outlined text-[1rem]">star</span>
                BESTSELLER
              </span>
            )}

            {item.isSpicy && (
              <span className="bg-[#FEF2F2] border border-red-100 text-[#DC2626] text-[0.7rem] font-black px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                <span className="material-symbols-outlined text-[1rem]">local_fire_department</span>
                SPICY
              </span>
            )}
            
            {item.calories && (
               <span className="bg-blue-50 border border-blue-500/10 text-blue-700 text-[0.7rem] font-black px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[1rem]">bolt</span>
                {item.calories} CAL
              </span>
            )}
          </div>

          <div className="flex justify-between items-start gap-4 mb-4">
            <h1 className="font-[family-name:var(--font-manrope)] font-black text-[1.75rem] md:text-[2.25rem] text-[#191c1d] leading-[1.1] tracking-tight">
              {item.name}
            </h1>
            <div className="flex flex-col items-end pt-1">
              <span className="font-[family-name:var(--font-manrope)] font-black text-[1.5rem] md:text-[1.75rem] text-[var(--accent)]">₹{item.price}</span>
              {item.discountedPrice && (
                <span className="text-[0.95rem] text-[#76777d] line-through font-bold opacity-60">₹{item.discountedPrice}</span>
              )}
            </div>
          </div>

          <div className="w-16 h-1.5 bg-[var(--accent)] rounded-full mb-6" />

          {item.description && (
            <div className="space-y-2 mb-8">
              <p className="text-[1rem] text-[#45464d] leading-[1.6] font-medium opacity-90">
                {item.description}
              </p>
            </div>
          )}

          {/* Customization Groups */}
          {item.customizationGroups && item.customizationGroups.length > 0 && (
            <div className="flex flex-col gap-10 mt-8 mb-4">
              {item.customizationGroups.map((group) => (
                <div key={group.id} className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <h3 className="font-[family-name:var(--font-manrope)] font-black text-[1rem] text-[#191c1d] uppercase tracking-widest">{group.name}</h3>
                      {group.required && (
                        <span className="bg-[var(--accent)] text-white text-[0.6rem] font-black px-2 py-0.5 rounded-md">REQ</span>
                      )}
                    </div>
                    <span className="text-[0.65rem] font-black uppercase tracking-[0.15em] text-[#76777d] bg-[#f8f9fa] px-3 py-1 rounded-full border border-[#f3f4f5]">
                      {group.required ? "Required" : "Optional"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {group.options.map((option) => (
                      <button
                        key={option.id}
                        className={`group relative flex items-center justify-between px-6 py-5 rounded-3xl transition-all duration-300 border-2 ${
                          option.isDefault 
                          ? "bg-[#FFF8F1]/50 border-[#F15E22]" 
                          : "bg-white border-[#f3f4f5] hover:border-[#191c1d]/20 active:scale-[0.98]"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            option.isDefault ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[#e1e2e3]"
                          }`}>
                            {option.isDefault && (
                              <div className="w-2 h-2 rounded-full bg-white animate-in zoom-in" />
                            )}
                          </div>
                          <span className={`text-[1rem] font-extrabold ${option.isDefault ? "text-black" : "text-[#191c1d]"}`}>
                            {option.name}
                          </span>
                        </div>
                        {option.price > 0 && (
                          <span className={`text-[1rem] font-black ${option.isDefault ? "text-[var(--accent)]" : "text-[#76777d]"}`}>
                            +₹{option.price}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Action Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-[#f3f4f5] px-6 py-5 flex items-center gap-4 z-20">
          {/* Quantity Stepper */}
          <div className="flex items-center bg-[#f8f9fa] border border-[#f3f4f5] rounded-2xl px-2 h-[56px] shadow-inner">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-10 h-10 rounded-xl hover:bg-white hover:shadow-sm transition-all text-[1.5rem] font-light text-[#191c1d] flex items-center justify-center"
            >
              −
            </button>
            <span className="w-10 text-center text-[1rem] font-black text-[#191c1d] font-[family-name:var(--font-manrope)]">
              {qty}
            </span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-10 h-10 rounded-xl hover:bg-white hover:shadow-sm transition-all text-[1.5rem] font-light text-[#191c1d] flex items-center justify-center"
            >
              +
            </button>
          </div>

          {/* Checkout Button */}
          <button
            onClick={handleAddToCart}
            className="flex-1 h-[56px] text-white rounded-2xl flex items-center justify-between px-6 font-[family-name:var(--font-manrope)] font-black text-[0.95rem] transition-all duration-300 active:scale-[0.97] hover:opacity-90"
            style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)" }}
          >
            <span className="flex items-center gap-2 uppercase tracking-widest text-[0.75rem]">
              ADD · ₹{totalPrice}
            </span>
            <span className="material-symbols-outlined text-[1.25rem]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

