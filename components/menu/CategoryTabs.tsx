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
      
      // Only scroll if the tab is not fully visible within its horizontal container
      if (tabRect.left < parentRect.left || tabRect.right > parentRect.right) {
        activeTab.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }
  }, [activeCategoryId]);

  return (
    <div
      style={{
        position: "sticky",
        top: 60,
        zIndex: 40,
        background: "#f8f9fa",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
        padding: "0.625rem 1rem",
      }}
    >
      <div
        ref={scrollRef}
        style={{
          display: "flex",
          gap: "0.5rem",
          overflowX: "auto",
          scrollBehavior: "smooth",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <style>{`.cat-tabs-scroll::-webkit-scrollbar { display: none; }`}</style>
        {categories.map((category) => {
          const isActive = activeCategoryId === category.id;
          return (
            <button
              key={category.id}
              data-id={category.id}
              onClick={() => onCategoryClick(category.id)}
              style={{
                height: 34,
                padding: "0 1rem",
                borderRadius: "9999px",
                fontSize: "0.75rem",
                fontWeight: isActive ? 600 : 500,
                fontFamily: "var(--font-inter), Inter, sans-serif",
                letterSpacing: "0.01em",
                whiteSpace: "nowrap",
                border: isActive ? "none" : "1px solid rgba(0,0,0,0.1)",
                background: isActive
                  ? "linear-gradient(135deg, #000000 0%, #131b2e 100%)"
                  : "transparent",
                color: isActive ? "#ffffff" : "#45464d",
                cursor: "pointer",
                transition: "all 0.2s ease",
                flexShrink: 0,
              }}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
