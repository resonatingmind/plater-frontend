"use client";

import React, { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { BottomTabBar } from "@/components/menu/BottomTabBar";

export default function CartPageClient() {
  const router = useRouter();
  const { 
    items, 
    tableName, 
    restaurantId, 
    restaurantSlug, 
    globalNote,
    getSubtotal,
    updateQuantity,
    updateNote,
    updateGlobalNote,
  } = useCartStore();

  const [activeNoteItemId, setActiveNoteItemId] = useState<string | null>(null);
  const [tempNote, setTempNote] = useState("");

  const subtotal = getSubtotal();
  const gst = subtotal * 0;
  const total = subtotal + gst;

  const handleBack = () => {
    if (restaurantId) {
      router.push(`/r/${restaurantId}`);
    } else {
      router.back();
    }
  };

  const handleUpdateNote = (itemId: string, currentNote: string) => {
    setActiveNoteItemId(itemId);
    setTempNote(currentNote || "");
  };

  const saveNote = (itemId: string) => {
    updateNote(itemId, tempNote);
    setActiveNoteItemId(null);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-24 h-24 bg-[#f3f4f5] rounded-full flex items-center justify-center mb-6"
        >
          <span className="material-symbols-outlined text-4xl text-[#76777d]">
            shopping_basket
          </span>
        </motion.div>
        <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl text-[#191c1d] mb-2">
          Your cart is empty
        </h2>
        <p className="text-[#76777d] mb-8 max-w-[240px] mx-auto text-sm leading-relaxed">
          Looks like you haven't added any delicacies to your cart yet.
        </p>
        <button 
          onClick={handleBack}
          className="bg-black text-white px-8 py-4 rounded-md font-bold font-[family-name:var(--font-manrope)] hover:opacity-90 transition-opacity"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col font-[family-name:var(--font-inter)] selection:bg-[#fd8b00]/20">
      <style>{`
        html, body { 
          -webkit-overflow-scrolling: touch !important; 
          scroll-behavior: auto !important;
        }
      `}</style>
      {/* Header */}
      <header className="sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-xl border-b border-[#f3f4f5]">
        <div className="w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto h-full flex items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#f3f4f5] transition-colors"
            >
              <span className="material-symbols-outlined text-[1.25rem] text-black">
                arrow_back
              </span>
            </button>
            <div className="w-9 h-9 rounded-full bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex items-center justify-center p-1 border border-[#f3f4f5]">
              <img src="/Circular-favicon.png" alt="Plater" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1rem] text-black leading-tight tracking-tight">
                Cart
              </h1>
              <span className="font-[family-name:var(--font-inter)] font-medium text-[0.625rem] text-[#76777d] uppercase tracking-wider">
                Review your delicacies
              </span>
            </div>
          </div>
          <div className="px-3 py-1 bg-[#f3f4f5] rounded-full">
            {/* <span className="text-[0.625rem] font-bold text-black uppercase tracking-wider">
              {tableName || "Table"}
            </span> */}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto w-full pt-8">
        <div className="bg-white border-y border-[#f3f4f5]">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div 
                key={item.cartItemId}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col border-b border-[#f3f4f5] last:border-0"
              >
                <div className="flex gap-4 p-5">
                  {item.imageUrl && (
                    <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0 bg-[#f3f4f5]">
                      <Image 
                        src={item.imageUrl} 
                        alt={item.name}
                        width={80}
                        height={80}
                        unoptimized={true}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-grow flex flex-col min-w-0">
                    <div className="flex justify-between items-start mb-1 gap-2">
                      <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[1rem] text-black leading-tight truncate">
                        {item.name}
                      </h3>
                      <span className="font-bold text-black text-[1rem] flex-shrink-0">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                    
                    {/* Item Customizations */}
                    {item.customizations && item.customizations.length > 0 && (
                      <p className="text-[0.75rem] text-[#76777d] mb-2 leading-snug">
                        {item.customizations.map(c => c.optionName).join(", ")}
                      </p>
                    )}

                    {/* Item Note */}
                    {!activeNoteItemId || activeNoteItemId !== item.cartItemId ? (
                      item.note && (
                        <div className="bg-[#f3f4f5] rounded-lg p-2 mb-3">
                          <p className="text-[0.75rem] text-[#191c1d] italic">
                            "{item.note}"
                          </p>
                        </div>
                      )
                    ) : null}

                    <div className="flex items-center justify-between mt-auto">
                      {/* Quantity Selector */}
                      <div 
                        className="w-[88px] h-9 rounded-xl flex items-center justify-between px-2 shadow-[0px_8px_20px_rgba(0,0,0,0.15)]"
                        style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
                      >
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-white text-[1.25rem] transition-transform active:scale-90"
                        >
                          −
                        </button>
                        <span className="font-bold text-[0.875rem] text-white">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-white text-[1.25rem] transition-transform active:scale-90"
                        >
                          +
                        </button>
                      </div>

                      {/* Add/Edit Note Action */}
                      {/* {(!activeNoteItemId || activeNoteItemId !== item.cartItemId) && (
                        <button 
                          onClick={() => handleUpdateNote(item.cartItemId, item.note || "")}
                          className="flex items-center gap-1.5 text-[0.75rem] font-bold text-[#76777d] hover:text-black transition-colors px-2 py-1"
                        >
                          <span className="material-symbols-outlined text-[1.125rem]">
                            {item.note ? 'edit_note' : 'add_comment'}
                          </span>
                          {item.note ? 'Edit Note' : 'Add Note'}
                        </button>
                      )} */}
                    </div>

                    {/* Note Input (Inline) */}
                    {/* {activeNoteItemId === item.cartItemId && (
                      <div className="mt-4 animate-in slide-in-from-top-2 duration-300">
                        <textarea
                          autoFocus
                          value={tempNote}
                          onChange={(e) => setTempNote(e.target.value)}
                          placeholder="Any special requests for this item?"
                          className="w-full bg-[#f3f4f5] border-none rounded-xl p-3 text-[0.8125rem] focus:ring-1 focus:ring-black placeholder:text-[#a1a1a1] resize-none"
                          rows={2}
                        />
                        <div className="flex justify-end gap-2 mt-2">
                          <button 
                            onClick={() => setActiveNoteItemId(null)}
                            className="px-3 py-1.5 text-[0.75rem] font-bold text-[#76777d]"
                          >
                            Cancel
                          </button>
                          <button 
                            onClick={() => saveNote(item.cartItemId)}
                            className="bg-black text-white px-4 py-1.5 rounded-lg text-[0.75rem] font-bold"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    )} */}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Action Buttons & Sections */}
        <div className="px-5 py-8 space-y-8">
          {/* Add More Items Section */}
          <button 
            onClick={handleBack}
            className="w-full h-16 border-2 border-dashed border-[#e1e2e3] bg-white  flex items-center justify-center gap-2 text-[#76777d] font-bold text-[0.875rem] hover:border-black/10 transition-all active:scale-[0.99]"
          >
            <span className="material-symbols-outlined text-[1.25rem]">
              add_circle
            </span>
            Add more items to your feast
          </button>

          {/* Special Requests Section */}
          {/* <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-[1.25rem] text-[#191c1d]">
                sticky_note_2
              </span>
              <h4 className="font-[family-name:var(--font-manrope)] font-bold text-[0.9375rem] text-[#191c1d]">
                Special Requests
              </h4>
            </div>
            <textarea 
              value={globalNote}
              onChange={(e) => updateGlobalNote(e.target.value)}
              placeholder="Allergies, delivery preferences, or seating notes..."
              className="w-full bg-white border border-transparent rounded-2xl p-4 text-[0.875rem] shadow-[0px_2px_8px_rgba(25,28,29,0.04)] focus:ring-1 focus:ring-black placeholder:text-[#a1a1a1] min-h-[120px] resize-none"
            />
          </div> */}

          {/* Bill Summary Section */}
          {/* <div className="mt-8 bg-[#f3f4f5] rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center text-[0.875rem]">
              <span className="text-[#76777d] font-medium">Subtotal</span>
              <span className="font-bold text-black">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-[0.875rem] pb-4">
              <span className="text-[#76777d] font-medium">GST (5%)</span>
              <span className="font-bold text-black">₹{gst.toFixed(2)}</span>
            </div>
            <div className="pt-2 flex justify-between items-center border-t border-[#e1e2e3]">
              <span className="font-[family-name:var(--font-manrope)] font-extrabold text-lg text-black uppercase tracking-tight">
                Total
              </span>
              <span className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl text-black">
                ₹{total.toFixed(2)}
              </span>
            </div>
          </div> */}
          
          {/* Bottom Spacer */}
          <div className="h-[140px]" />
        </div>
      </main>

      {/* Sticky Bottom Section */}
      <div className="fixed bottom-[68px] left-4 right-4 z-[45] flex justify-center animate-[slideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
        <style>{`
          @keyframes slideUp {
            from { transform: translateY(80px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}</style>
        <div className="w-full max-w-[416px] md:max-w-[608px] lg:max-w-[688px] xl:max-w-[768px]">
          <button 
            disabled={items.length === 0}
            onClick={() => router.push('/checkout')}
            className="w-full h-14 bg-black disabled:bg-[#f3f4f5] disabled:text-[#76777d] text-white rounded-md font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] flex items-center justify-between px-6 shadow-[0px_12px_32px_rgba(19,27,46,0.25)] active:scale-[0.98] transition-all"
            style={{
              background: items.length > 0 ? "linear-gradient(135deg, #000000 0%, #131b2e 100%)" : ""
            }}
          >
            <div className="flex flex-col items-start translate-y-0.5">
              <span className="font-[family-name:var(--font-inter)] text-[0.5625rem] font-semibold text-white/50 uppercase tracking-[0.1em] leading-none mb-1">
                TOTAL TO PAY
              </span>
              <span className="font-[family-name:var(--font-manrope)] text-[1.125rem] font-bold text-white leading-none">
                ₹{total.toFixed(2)}
              </span>
            </div>
            
            <div className="flex items-center gap-1.5">
              <span className="font-[family-name:var(--font-inter)] text-[0.8125rem] font-semibold text-white">
                Proceed to Checkout
              </span>
              <span className="material-symbols-outlined text-[1.125rem]">
                arrow_forward
              </span>
            </div>
          </button>
        </div>
      </div>

      {restaurantId && <BottomTabBar restaurantId={restaurantId} />}
    </div>
  );
}
