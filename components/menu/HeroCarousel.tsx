"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { MenuItem } from "@/types/menu";
import { useRouter } from "next/navigation";

interface HeroCarouselProps {
  items: MenuItem[];
  restaurantSlug: string;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ items, restaurantSlug }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const router = useRouter();

  const goTo = useCallback((index: number) => {
    setIsTransitioning(true);
    setActiveIndex(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      goTo((activeIndex + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length, activeIndex, goTo]);

  if (!items || items.length === 0) return null;

  const handleItemClick = (itemId: string) => {
    router.push(`/customer/menu/${restaurantSlug}/item/${itemId}`);
  };

  return (
    <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
      {/* Slides Container */}
      <div
        style={{
          display: "flex",
          transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: `translateX(-${activeIndex * 100}%)`,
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
              style={{ objectFit: "cover" }}
              priority
            />
            {/* Dark gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.05) 100%)",
              }}
            />

            {/* Content */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "1.25rem",
              }}
            >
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
                background: activeIndex === index
                  ? "#ffffff"
                  : "rgba(255,255,255,0.4)",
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
