"use client";

import React from "react";
import { MenuItemCard } from "./MenuItemCard";
import { MenuCategory } from "@/types/menu";

interface CategorySectionProps {
  category: MenuCategory;
  onItemClick: (itemId: string) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = React.memo(({
  category,
  onItemClick,
}) => {
  return (
    <div id={category.id} className="pt-6">
      {/* Sticky header */}
      <div 
        className="flex items-center justify-between px-5 md:px-10 lg:px-16 py-3.5 sticky z-30 border-y border-[#f3f4f5]/60 bg-[#f8f9fa]/95 backdrop-blur-md transition-all duration-300"
        style={{ top: "var(--sticky-offset, 194px)" }}
      >
        <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.125rem] text-black tracking-tight m-0 uppercase">
          {category.name}
        </h2>
        <span className="font-bold text-[0.625rem] text-[#76777d] tracking-[0.05em] uppercase bg-[#f3f4f5] px-2 py-1 rounded-md">
          {category.items.length} ITEMS
        </span>
      </div>

      {/* Items Container */}
      <div className="flex flex-col">
        {category.items.map((item) => (
          <div key={item.id} className="animate-in fade-in duration-500 fill-mode-both">
            <MenuItemCard
              item={item}
              onClick={onItemClick}
            />
          </div>
        ))}
      </div>
    </div>
  );
});

CategorySection.displayName = "CategorySection";
