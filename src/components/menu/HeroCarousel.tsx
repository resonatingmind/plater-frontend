"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { MenuItem } from "@/types/menu";
import { useRouter } from "next/navigation";

interface HeroCarouselProps {
  items: MenuItem[];
  restaurantId: string;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ items, restaurantId }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);
  const isDragging = useRef(false);
  const [dragOffset, setDragOffset] = useState(0);

  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    setActiveIndex(clamped);
    setDragOffset(0);
  }, [items.length]);

  // Auto-rotate
  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length, activeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    isDragging.current = true;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    const delta = e.touches[0].clientX - touchStartX.current;
    touchDeltaX.current = delta;
    setDragOffset(delta);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    const threshold = 50;
    if (touchDeltaX.current < -threshold) {
      goTo(activeIndex + 1);
    } else if (touchDeltaX.current > threshold) {
      goTo(activeIndex - 1);
    } else {
      setDragOffset(0);
    }
    touchDeltaX.current = 0;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    touchStartX.current = e.clientX;
    isDragging.current = true;
    touchDeltaX.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const delta = e.clientX - touchStartX.current;
    touchDeltaX.current = delta;
    setDragOffset(delta);
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const threshold = 50;
    if (touchDeltaX.current < -threshold) {
      goTo(activeIndex + 1);
    } else if (touchDeltaX.current > threshold) {
      goTo(activeIndex - 1);
    } else {
      setDragOffset(0);
    }
    touchDeltaX.current = 0;
  };

  if (!items || items.length === 0) return null;

  const handleItemClick = (itemId: string) => {
    if (Math.abs(touchDeltaX.current) < 5) {
      router.push(`/r/${restaurantId}/item/${itemId}`);
    }
  };

  const containerWidth = containerRef.current?.offsetWidth || 0;
  const translateX = -(activeIndex * 100) + (containerWidth > 0 ? (dragOffset / containerWidth) * 100 : 0);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Slides */}
      <div
        className="flex cursor-grab"
        style={{
          transition: isDragging.current ? "none" : "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: `translateX(${translateX}%)`,
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className="flex-shrink-0 w-full h-[220px] relative cursor-pointer"
          >
            {item.imageUrl ? (
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                unoptimized={true}
                className="object-cover pointer-events-none"
                priority
                draggable={false}
              />
            ) : (
              <div className="w-full h-full bg-[#131b2e] pointer-events-none" />
            )}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.05) 100%)",
              }}
            />

            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span
                className="inline-block text-white text-[0.5625rem] font-bold font-[family-name:var(--font-inter)] px-2.5 py-[0.1875rem] rounded-[4px] tracking-[0.08em] uppercase mb-1.5"
                style={{ background: "linear-gradient(135deg, #904d00 0%, #D4590A 100%)" }}
              >
                TODAY&apos;S SPECIAL
              </span>
              <h3 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] text-white leading-[1.2] my-1 tracking-[-0.01em]">
                {item.name}
              </h3>
              <p className="font-[family-name:var(--font-inter)] text-[0.75rem] text-white/60 leading-[1.4] overflow-hidden text-ellipsis whitespace-nowrap mb-1.5">
                {item.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] text-[#ffdcc3]">
                  ₹{item.price}
                </span>
                <span
                  className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm py-1.5 px-3 rounded-full text-[0.6875rem] font-semibold text-white font-[family-name:var(--font-inter)]"
                >
                  View
                  <span className="material-symbols-outlined text-[0.875rem]">arrow_forward</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      {items.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={(e) => { e.stopPropagation(); goTo(index); }}
              className="h-1.5 rounded-[3px] border-none cursor-pointer transition-all duration-300 ease-in-out p-0"
              style={{
                width: activeIndex === index ? 20 : 6,
                background: activeIndex === index ? "#ffffff" : "rgba(255,255,255,0.4)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
