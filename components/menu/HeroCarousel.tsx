"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { MenuItem } from "@/types/menu";

interface HeroCarouselProps {
  items: MenuItem[];
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (!items || items.length === 0) return null;

  return (
    <div style={{ padding: "0.5rem 1rem 0", position: "relative" }}>
      <div
        style={{
          display: "flex",
          gap: "0.75rem",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          paddingBottom: "0.5rem",
        }}
      >
        <style>{`.hero-scroll::-webkit-scrollbar { display: none; }`}</style>
        {items.map((item, index) => (
          <div
            key={item.id}
            style={{
              flexShrink: 0,
              width: 260,
              height: 180,
              borderRadius: "1rem",
              overflow: "hidden",
              position: "relative",
              scrollSnapAlign: "center",
              boxShadow: "0px 8px 24px rgba(25,28,29,0.1)",
            }}
          >
            <Image
              src={item.imageUrl || ""}
              alt={item.name}
              fill
              style={{ objectFit: "cover" }}
              priority={index === 0}
            />
            {/* Dark gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)",
              }}
            />

            {/* Content */}
            <div style={{ position: "absolute", bottom: 0, left: 0, padding: "0.875rem", width: "100%" }}>
              <span
                style={{
                  display: "inline-block",
                  background: "linear-gradient(135deg, #904d00 0%, #D4590A 100%)",
                  color: "#ffffff",
                  fontSize: "0.5625rem",
                  fontWeight: 700,
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  padding: "0.125rem 0.5rem",
                  borderRadius: "4px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                  marginBottom: "0.25rem",
                }}
              >
                TODAY&apos;S SPECIAL
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontWeight: 800,
                  fontSize: "1.0625rem",
                  color: "#ffffff",
                  lineHeight: 1.2,
                  margin: "0.125rem 0",
                }}
              >
                {item.name}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontSize: "0.6875rem",
                  color: "rgba(255,255,255,0.65)",
                  lineHeight: 1.4,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  margin: "0 0 0.25rem",
                }}
              >
                {item.description}
              </p>
              <span
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.9375rem",
                  color: "#ffdcc3",
                }}
              >
                ₹{item.price}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      {items.length > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 8 }}>
          {items.map((_, index) => (
            <div
              key={index}
              style={{
                width: activeIndex === index ? 16 : 6,
                height: 6,
                borderRadius: 3,
                background: activeIndex === index
                  ? "linear-gradient(135deg, #000000 0%, #131b2e 100%)"
                  : "rgba(0,0,0,0.12)",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
