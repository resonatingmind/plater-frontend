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
    <div id={category.id} className="pt-4 pb-1">
      {/* Sticky header */}
      <div className="flex items-center justify-between px-4 py-2 sticky top-[115px] bg-[#f8f9fa] z-30">
        <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.125rem] text-[#191c1d] tracking-[-0.01em] m-0">
          {category.name}
        </h2>
        <span className="font-[family-name:var(--font-inter)] text-[0.5625rem] font-semibold text-[#7c839b] tracking-[0.1em] uppercase">
          {category.items.length} ITEMS
        </span>
      </div>

      {/* Items within a card container */}
      <div className="mx-4 bg-white rounded-2xl overflow-hidden shadow-[0px_4px_16px_rgba(25,28,29,0.04)] border border-black/[0.05]">
        {category.items.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onClick={() => onItemClick(item.id)}
          />
        ))}
      </div>
    </div>
  );
};
