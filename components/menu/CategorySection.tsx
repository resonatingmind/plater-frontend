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
    <div id={category.id} className="pt-6">
      {/* Sticky header */}
      <div className="flex items-center justify-between px-5 py-3 sticky top-[122px] bg-[#f8f9fa]/80 backdrop-blur-md z-30">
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
