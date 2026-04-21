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
import { ItemDetailClient } from "@/components/menu/ItemDetailSheet";

// Data fetching helper
import { getFullMenu } from "@/lib/menu";

interface MenuPageClientProps {
  restaurantId: string;
  tableId?: string;
}

export const MenuPageClient: React.FC<MenuPageClientProps> = ({
  restaurantId,
  tableId,
}) => {
  const router = useRouter();
  const { setRestaurantAndTable } = useCartStore();

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [featuredItems, setFeaturedItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const [activeCategoryId, setActiveCategoryId] = useState("");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchData() {
      try {
        const { restaurant: _restaurant, categories: _categories, featuredItems: _featured } = await getFullMenu(restaurantId);
        
        if (!_restaurant) {
          if (isMounted) {
            setError(true);
            setLoading(false);
          }
          return;
        }

        if (isMounted) {
          setRestaurant(_restaurant);
          const validCategories = _categories.filter((c: MenuCategory) => c.items.length > 0);
          setCategories(validCategories);
          setFeaturedItems(_featured);
          if (validCategories.length > 0) {
            setActiveCategoryId(validCategories[0].id);
          }
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(true);
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [restaurantId]);

  useEffect(() => {
    if (restaurant?.id) {
      setRestaurantAndTable(
        restaurant.id,
        restaurant.slug,
        tableId || "anonymous",
        tableId ? `Table ${tableId}` : "Table"
      );
    }
  }, [restaurant?.id, restaurant?.slug, tableId, setRestaurantAndTable]);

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

      setTimeout(() => {
        isScrollingRef.current = false;
      }, 800);
    }
  };

  const activeCategoryIdRef = React.useRef(activeCategoryId);
  activeCategoryIdRef.current = activeCategoryId;

  useEffect(() => {
    if (categories.length === 0) return;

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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-[#f8f9fa] selection:bg-[#fd8b00]/20">
        <div className="w-12 h-12 border-4 border-[#fd8b00]/20 border-t-[#fd8b00] rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-[#f8f9fa] p-8 text-center">
        <h1 className="text-2xl font-bold mb-2 text-black">Menu not found</h1>
        <p className="text-muted-foreground">The restaurant you are looking for does not exist.</p>
      </div>
    );
  }

  if (!restaurant.acceptingOrders) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-[#f8f9fa] p-8 text-center">
        <h1 className="text-2xl font-bold mb-2 text-black">Kitchen is Closed</h1>
        <p className="text-muted-foreground">This restaurant is currently not accepting orders.</p>
      </div>
    );
  }

  const totalResultsCount = filteredCategories.reduce(
    (acc, cat) => acc + cat.items.length,
    0
  );

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] selection:bg-[#fd8b00]/20">
      <style>{`
        html, body { 
          -webkit-overflow-scrolling: touch !important; 
          scroll-behavior: auto !important;
        }
        .menu-main img { will-change: transform, opacity; }
      `}</style>

      <Navbar restaurantName={restaurant.name} tableId={tableId} />

      <main className="max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto">
        {/* Hide banner for now */}
        {/* {!searchQuery && activeFilters.size === 0 && (
          <div className="md:rounded-2xl md:overflow-hidden md:mx-4 md:mt-2 md:shadow-[0px_8px_24px_rgba(25,28,29,0.08)]">
            <HeroCarousel items={featuredItems} restaurantId={restaurantId} />
          </div>
        )} */}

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
                onItemClick={(id) => setSelectedItemId(id)}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 px-8 text-center">
              <div className="w-14 h-14 bg-[#f3f4f5] rounded-full flex items-center justify-center mb-4 text-2xl">
                🍽️
              </div>
              <h3 className="font-[family-name:var(--font-manrope)] font-bold text-[1rem] text-[#191c1d] mb-1">
                Nothing found
              </h3>
              <p className="text-[0.8125rem] text-[#76777d]">
                Try clearing filters or search for something else.
              </p>
            </div>
          )}
        </div>

        {/* Bottom Spacer */}
        <div className="h-[140px]" />
      </main>

      <CheckoutBar restaurantId={restaurantId} />
      <BottomTabBar restaurantId={restaurantId} />

      {selectedItemId && restaurant && (
        <ItemDetailClient
          item={
            categories
              .flatMap((c) => c.items)
              .find((i) => i.id === selectedItemId)!
          }
          restaurant={restaurant}
          onClose={() => setSelectedItemId(null)}
        />
      )}
    </div>
  );
};
