"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Navbar } from "@/components/menu/Navbar";
import { HeroCarousel } from "@/components/menu/HeroCarousel";
import { CategoryTabs } from "@/components/menu/CategoryTabs";
import { SearchAndFilter } from "@/components/menu/SearchAndFilter";
import { CategorySection } from "@/components/menu/CategorySection";
import { CheckoutBar } from "@/components/menu/CheckoutBar";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { Restaurant, MenuCategory, MenuItem } from "@/types/menu";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";

interface MenuPageClientProps {
  restaurant: Restaurant;
  categories: MenuCategory[];
  featuredItems: MenuItem[];
  table: { name: string } | null;
  tableToken?: string;
}

export const MenuPageClient: React.FC<MenuPageClientProps> = ({
  restaurant,
  categories,
  featuredItems,
  table,
  tableToken,
}) => {
  const router = useRouter();
  const { setRestaurantAndTable } = useCartStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id || "");

  useEffect(() => {
    if (restaurant.id) {
       setRestaurantAndTable(restaurant.id, tableToken || "anonymous");
    }
  }, [restaurant.id, tableToken, setRestaurantAndTable]);

  const toggleFilter = (filter: string) => {
    const newFilters = new Set(activeFilters);
    if (newFilters.has(filter)) {
      newFilters.delete(filter);
    } else {
      newFilters.add(filter);
    }
    setActiveFilters(newFilters);
  };

  const filteredCategories = useMemo(() => {
    return categories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          const matchesSearch =
            !searchQuery ||
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description?.toLowerCase().includes(searchQuery.toLowerCase());

          const matchesVeg =
            !activeFilters.has("veg") ||
            item.foodType === "VEG" ||
            item.foodType === "VEGAN";
          const matchesNonVeg =
            !activeFilters.has("nonveg") || item.foodType === "NON_VEG";
          const matchesBestseller =
            !activeFilters.has("bestseller") || item.isPopular;

          return matchesSearch && matchesVeg && matchesNonVeg && matchesBestseller;
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [categories, searchQuery, activeFilters]);

  const isScrollingRef = React.useRef(false);

  const handleCategoryClick = (id: string) => {
    setActiveCategoryId(id);
    const element = document.getElementById(id);
    if (element) {
      isScrollingRef.current = true;
      const offset = 115;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // Reset isScrolling after smooth scroll finishes (roughly 800ms)
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 800);
    }
  };

  const activeCategoryIdRef = React.useRef(activeCategoryId);
  activeCategoryIdRef.current = activeCategoryId;

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-115px 0px -60% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      if (isScrollingRef.current) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting && activeCategoryIdRef.current !== entry.target.id) {
          setActiveCategoryId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    categories.forEach((cat) => {
      const element = document.getElementById(cat.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [categories]);

  const totalResultsCount = filteredCategories.reduce(
    (acc, cat) => acc + cat.items.length,
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8f9fa",
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
      }}
    >
      {/* Responsive Styles */}
      <style>{`
        .menu-main { max-width: 448px; margin: 0 auto; }
        .menu-carousel-wrap { border-radius: 0; overflow: hidden; }

        @media (min-width: 768px) {
          .menu-main { max-width: 640px; }
          .menu-carousel-wrap { border-radius: 1rem; margin: 0.5rem 1rem 0; overflow: hidden; box-shadow: 0px 8px 24px rgba(25,28,29,0.08); }
        }
        @media (min-width: 1024px) { .menu-main { max-width: 720px; } }
        @media (min-width: 1280px) { .menu-main { max-width: 800px; } }

        /* Scroll performance */
        html, body { -webkit-overflow-scrolling: touch; scroll-behavior: auto; }
        .menu-main img { will-change: auto; }
      `}</style>

      <Navbar restaurantName={restaurant.name} />
      
      <main className="menu-main">
        {!searchQuery && activeFilters.size === 0 && (
          <div className="menu-carousel-wrap">
            <HeroCarousel items={featuredItems} restaurantSlug={restaurant.slug} />
          </div>
        )}

        <CategoryTabs
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          activeCategoryId={activeCategoryId}
          onCategoryClick={handleCategoryClick}
        />

        <SearchAndFilter
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeFilters={activeFilters}
          toggleFilter={toggleFilter}
          resultsCount={
            searchQuery || activeFilters.size > 0 ? totalResultsCount : undefined
          }
        />

        <div>
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                onItemClick={(id) => router.push(`/customer/menu/${restaurant.slug}/item/${id}`)}
              />
            ))
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "5rem 2rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  background: "#f3f4f5",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem",
                  fontSize: "1.5rem",
                }}
              >
                🍽️
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "#191c1d",
                  margin: "0 0 0.25rem",
                }}
              >
                Nothing found
              </h3>
              <p style={{ fontSize: "0.8125rem", color: "#76777d", margin: 0 }}>
                Try clearing filters or search for something else.
              </p>
            </div>
          )}
        </div>
        
        {/* Bottom Spacer to ensure last items are scrollable above the bars */}
        <div style={{ height: 260 }} />
      </main>

      <CheckoutBar restaurantSlug={restaurant.slug} />
      <BottomTabBar restaurantSlug={restaurant.slug} />
    </div>
  );
};
