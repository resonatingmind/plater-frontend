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
  const [sortBy, setSortBy] = useState<"default" | "price" | "name">("default");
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
      // Mutual exclusion for veg/non-veg
      if (filter === "veg") {
        newFilters.delete("nonveg");
      } else if (filter === "nonveg") {
        newFilters.delete("veg");
      }
      newFilters.add(filter);
    }
    setActiveFilters(newFilters);
  };

  const filteredCategories = useMemo(() => {
    return categories
      .map((category) => {
        let items = category.items.filter((item) => {
          const matchesSearch =
            !searchQuery ||
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description?.toLowerCase().includes(searchQuery.toLowerCase());

          const matchesVeg =
            !activeFilters.has("veg") ||
            item.foodType === "VEG" ||
            item.foodType === "VEGAN";
          const matchesNonVeg =
            !activeFilters.has("nonveg") || item.foodType === "NON_VEG" || item.foodType === "EGG";
          const matchesBestseller =
            !activeFilters.has("bestseller") || item.isBestseller;

          return matchesSearch && matchesVeg && matchesNonVeg && matchesBestseller;
        });

        // Sorting logic within each category
        if (sortBy === "price") {
          items = [...items].sort((a, b) => {
            const priceA = a.discountedPrice ?? a.price;
            const priceB = b.discountedPrice ?? b.price;
            return priceA - priceB;
          });
        } else if (sortBy === "name") {
          items = [...items].sort((a, b) => a.name.localeCompare(b.name));
        }

        return { ...category, items };
      })
      .filter((category) => category.items.length > 0);
  }, [categories, searchQuery, activeFilters, sortBy]);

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
      <div className="flex flex-col min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] selection:bg-[#fd8b00]/20">
        <header className="h-16 bg-white border-b border-[#f3f4f5]">
          <div className="w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto h-full flex items-center px-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex items-center justify-center p-1 border border-[#f3f4f5] overflow-hidden">
                {restaurant.logoUrl ? (
                  <img src={restaurant.logoUrl} alt={restaurant.name} className="w-full h-full object-contain" />
                ) : (
                  <span className="font-[family-name:var(--font-manrope)] font-bold text-black text-lg">
                    {restaurant.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="flex flex-col">
                <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1rem] text-black leading-tight tracking-tight">
                  {restaurant.name}
                </h1>
                <span className="font-[family-name:var(--font-inter)] font-medium text-[0.625rem] text-red-500 uppercase tracking-wider">
                  Currently Closed
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center p-8 text-center max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto w-full">
          <div className="w-24 h-24 bg-white shadow-sm border border-[#f3f4f5] rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-4xl text-[#191c1d]">
              storefront
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-manrope)] font-bold text-2xl text-[#191c1d] mb-2">
            Kitchen is Closed
          </h2>
          <p className="text-[#76777d] mb-8 max-w-[280px] mx-auto text-sm leading-relaxed">
            {restaurant.name} is currently not accepting orders. Please check back later.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-black text-white px-8 py-3.5 rounded-xl text-sm font-bold font-[family-name:var(--font-manrope)] hover:opacity-90 transition-opacity flex items-center gap-2 shadow-[0px_8px_24px_rgba(0,0,0,0.15)]"
          >
            <span className="material-symbols-outlined text-[1.125rem]">refresh</span>
            Refresh Page
          </button>
        </main>

        <footer className="py-6 text-center bg-white border-t border-[#f3f4f5]">
          <div className="flex items-center justify-center gap-2">
            <span className="font-[family-name:var(--font-inter)] font-semibold text-[0.65rem] text-[#a1a1a1] uppercase tracking-wider">
              Powered by
            </span>
            <div className="flex items-center gap-1.5 focus:outline-none">
              <div className="w-4 h-4 bg-black rounded-sm flex items-center justify-center p-[2px]">
                <img src="/Circular-favicon.png" alt="Plater Logo" className="w-full h-full object-contain invert brightness-0" />
              </div>
              <span className="font-[family-name:var(--font-manrope)] font-extrabold text-[0.875rem] text-black tracking-tight">
                Plater
              </span>
            </div>
          </div>
        </footer>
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
          sortBy={sortBy}
          setSortBy={setSortBy}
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
