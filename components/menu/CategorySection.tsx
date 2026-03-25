"use client";

import React from "react";
import { MenuItemCard } from "./MenuItemCard";
import { MenuCategory } from "@/types/menu";

interface CategorySectionProps {
  category: MenuCategory;
  onItemClick: (itemId: string) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  category,
  onItemClick,
}) => {
  return (
    <section id={category.id} style={{ paddingTop: "1rem", paddingBottom: "0.25rem" }}>
      {/* Sticky header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.5rem 1rem",
          position: "sticky",
          top: 107,
          background: "#f8f9fa",
          zIndex: 30,
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-manrope), Manrope, sans-serif",
            fontWeight: 800,
            fontSize: "1.125rem",
            color: "#191c1d",
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          {category.name}
        </h2>
        <span
          style={{
            fontFamily: "var(--font-inter), Inter, sans-serif",
            fontSize: "0.5625rem",
            fontWeight: 600,
            color: "#7c839b",
            letterSpacing: "0.1em",
            textTransform: "uppercase" as const,
          }}
        >
          {category.items.length} ITEMS
        </span>
      </div>

      {/* Items within a card container */}
      <div
        style={{
          margin: "0 1rem",
          background: "#ffffff",
          borderRadius: "1rem",
          overflow: "hidden",
          boxShadow: "0px 4px 16px rgba(25,28,29,0.04)",
          border: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        {category.items.map((item, index) => (
          <MenuItemCard
            key={item.id}
            item={item}
            variant={index === 0 && item.isPopular ? "featured" : "horizontal"}
            onClick={() => onItemClick(item.id)}
          />
        ))}
      </div>
    </section>
  );
};
