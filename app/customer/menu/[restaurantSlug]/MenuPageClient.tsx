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

  const handleCategoryClick = (id: string) => {
    setActiveCategoryId(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 160;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // Intersection Observer for scroll tracking
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-160px 0px -40% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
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
        paddingBottom: 130,
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
      }}
    >
      {/* Material Symbols */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
      />

      <Navbar restaurantName={restaurant.name} />
      
      <main style={{ maxWidth: 448, margin: "0 auto" }}>
        {!searchQuery && activeFilters.size === 0 && (
          <HeroCarousel items={featuredItems} restaurantSlug={restaurant.slug} />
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
      </main>

      <CheckoutBar restaurantSlug={restaurant.slug} />
      <BottomTabBar restaurantSlug={restaurant.slug} />
    </div>
  );
};
