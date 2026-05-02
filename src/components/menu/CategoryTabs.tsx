"use client";

import React, { useRef, useEffect } from "react";

interface CategoryTabsProps {
  categories: { id: string; name: string }[];
  activeCategoryId: string;
  onCategoryClick: (id: string) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  activeCategoryId,
  onCategoryClick,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const activeTab = scrollRef.current?.querySelector(
      `[data-id="${activeCategoryId}"]`
    ) as HTMLElement;

    if (activeTab && scrollRef.current) {
      const parent = scrollRef.current;
      const parentRect = parent.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();

      if (tabRect.left < parentRect.left || tabRect.right > parentRect.right) {
        const scrollLeft = activeTab.offsetLeft - parent.offsetWidth / 2 + activeTab.offsetWidth / 2;
        parent.scrollTo({
          left: scrollLeft,
          behavior: "smooth"
        });
      }
    }
  }, [activeCategoryId]);

  return (
    <div className="sticky top-[80px] z-40 bg-white/95 backdrop-blur-md border-b border-[#f3f4f5] py-3 px-5">
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => {
          const isActive = activeCategoryId === category.id;
          return (
            <button
              key={category.id}
              data-id={category.id}
              onClick={() => onCategoryClick(category.id)}
              className={`h-[34px] px-4 rounded-full text-xs tracking-[0.01em] whitespace-nowrap flex-shrink-0 cursor-pointer transition-all duration-200 font-[family-name:var(--font-inter)] ${
                isActive
                  ? "font-semibold text-white border-none"
                  : "font-semibold text-[#45464d] border border-black/10 bg-transparent"
              }`}
              style={
                isActive
                  ? { background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }
                  : undefined
              }
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
