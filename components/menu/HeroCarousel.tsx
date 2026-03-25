"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { MenuItem } from "@/types/menu";
import { useRouter } from "next/navigation";

interface HeroCarouselProps {
  items: MenuItem[];
  restaurantSlug: string;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ items, restaurantSlug }) => {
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

  // Touch handlers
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

  // Mouse drag handlers (desktop)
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
    // Only navigate if the user didn't drag
    if (Math.abs(touchDeltaX.current) < 5) {
      router.push(`/customer/menu/${restaurantSlug}/item/${itemId}`);
    }
  };

  const containerWidth = containerRef.current?.offsetWidth || 0;
  const translateX = -(activeIndex * 100) + (containerWidth > 0 ? (dragOffset / containerWidth) * 100 : 0);

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", width: "100%", overflow: "hidden", userSelect: "none" }}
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
        style={{
          display: "flex",
          transition: isDragging.current ? "none" : "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: `translateX(${translateX}%)`,
          cursor: "grab",
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            style={{
              flexShrink: 0,
              width: "100%",
              height: 220,
              position: "relative",
              cursor: "pointer",
            }}
          >
            <Image
              src={item.imageUrl || ""}
              alt={item.name}
              fill
              style={{ objectFit: "cover", pointerEvents: "none" }}
              priority
              draggable={false}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.05) 100%)",
              }}
            />

            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.25rem" }}>
              <span
                style={{
                  display: "inline-block",
                  background: "linear-gradient(135deg, #904d00 0%, #D4590A 100%)",
                  color: "#ffffff",
                  fontSize: "0.5625rem",
                  fontWeight: 700,
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  padding: "0.1875rem 0.625rem",
                  borderRadius: "4px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                  marginBottom: "0.375rem",
                }}
              >
                TODAY&apos;S SPECIAL
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontWeight: 800,
                  fontSize: "1.25rem",
                  color: "#ffffff",
                  lineHeight: 1.2,
                  margin: "0.25rem 0 0.125rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {item.name}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: 1.4,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  margin: "0 0 0.375rem",
                }}
              >
                {item.description}
              </p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    fontWeight: 700,
                    fontSize: "1.0625rem",
                    color: "#ffdcc3",
                  }}
                >
                  ₹{item.price}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    background: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(8px)",
                    padding: "0.375rem 0.75rem",
                    borderRadius: "9999px",
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    color: "#ffffff",
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                  }}
                >
                  View
                  <span className="material-symbols-outlined" style={{ fontSize: "0.875rem" }}>arrow_forward</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      {items.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 6,
            zIndex: 10,
          }}
        >
          {items.map((_, index) => (
            <button
              key={index}
              onClick={(e) => { e.stopPropagation(); goTo(index); }}
              style={{
                width: activeIndex === index ? 20 : 6,
                height: 6,
                borderRadius: 3,
                background: activeIndex === index ? "#ffffff" : "rgba(255,255,255,0.4)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
