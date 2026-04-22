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

import { useQuery } from "@tanstack/react-query";

// Data fetching helper
import { getFullMenu } from "@/lib/menu";

// Remove MenuPageSkeleton as we will use a full-page animated splash overlay.


interface MenuPageClientProps {
  restaurantId: string;
  tableId?: string;
  initialMenu?: any;
}

export const MenuPageClient: React.FC<MenuPageClientProps> = ({
  restaurantId,
  tableId,
  initialMenu,
}) => {
  const router = useRouter();
  const { setRestaurantAndTable } = useCartStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["fullMenu", restaurantId, tableId],
    queryFn: () => getFullMenu(restaurantId, tableId),
    initialData: initialMenu,
    staleTime: 60 * 1000, // 1 minute
  });

  const restaurant: Restaurant | null = data?.restaurant || null;
  const tableInfo = data?.table || null;
  const categories: MenuCategory[] = data?.categories?.filter((c: MenuCategory) => c.items.length > 0) || [];
  const featuredItems: MenuItem[] = data?.featuredItems || [];

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<"default" | "price" | "name">("default");
  const [activeCategoryId, setActiveCategoryId] = useState("");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  // Splash animation state
  const [isSplashRendered, setIsSplashRendered] = useState(true);
  const [isSplashHiding, setIsSplashHiding] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasShown = sessionStorage.getItem(`splash_shown_${restaurantId}`);
      
      if (hasShown) {
        setIsSplashRendered(false);
      } else if (!isLoading) {
        // Mark as shown
        sessionStorage.setItem(`splash_shown_${restaurantId}`, "true");
        
        // Smooth entrance delay before hiding
        const fadeTimer = setTimeout(() => {
          setIsSplashHiding(true);
        }, 1500);

        const removeTimer = setTimeout(() => {
          setIsSplashRendered(false);
        }, 2200);

        return () => {
          clearTimeout(fadeTimer);
          clearTimeout(removeTimer);
        };
      }
    }
  }, [isLoading, restaurantId]);

  useEffect(() => {
    if (categories.length > 0 && !activeCategoryId) {
      setActiveCategoryId(categories[0].id);
    }
  }, [categories, activeCategoryId]);

  useEffect(() => {
    if (restaurant?.id) {
      // If we have table info from backend, use it. Otherwise fallback to tableId or anonymous.
      const tableToken = tableInfo?.id || tableId || "anonymous";
      const tableNameDisplay = tableInfo?.name || (tableId ? `Table ${tableId}` : "Table");
      
      setRestaurantAndTable(
        restaurant.id,
        restaurant.slug,
        tableToken,
        tableNameDisplay
      );
    }
  }, [restaurant?.id, restaurant?.slug, tableId, tableInfo, setRestaurantAndTable]);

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
      .map((category: MenuCategory) => {
        let items = category.items.filter((item: MenuItem) => {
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
      .filter((category: MenuCategory) => category.items.length > 0);
  }, [categories, searchQuery, activeFilters, sortBy]);

  const isScrollingRef = React.useRef(false);

  const handleCategoryClick = (id: string) => {
    setActiveCategoryId(id);
    const element = document.getElementById(id);
    if (element) {
      isScrollingRef.current = true;
      const offset = 131;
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

    const handleScroll = () => {
      if (isScrollingRef.current) return;
      
      const scrollPosition = window.scrollY + 141; // 131 offset + small buffer
      let currentActiveId = activeCategoryIdRef.current;
      
      for (const category of categories) {
        const element = document.getElementById(category.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            currentActiveId = category.id;
          }
        }
      }

      if (currentActiveId && currentActiveId !== activeCategoryIdRef.current) {
        setActiveCategoryId(currentActiveId);
      }
    };

    let rafId: number;
    const scrollListener = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", scrollListener, { passive: true });
    scrollListener(); // check initial

    return () => {
      window.removeEventListener("scroll", scrollListener);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [categories]);

  if (isError || !restaurant) {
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
              <span className="font-[family-name:var(--font-manrope)] font-extrabold text-[0.875rem] text-[#fd8b00] tracking-tight">
                Plater
              </span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  const totalResultsCount = filteredCategories.reduce(
    (acc: number, cat: MenuCategory) => acc + cat.items.length,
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

      {/* Splash Logo Overlay */}
      {isSplashRendered && (
        <>
          <div 
            id="splash-overlay"
            className={`fixed inset-0 bg-[#f8f9fa] flex items-center justify-center z-[100] transition-all duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSplashHiding ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
            }`}
          >
            <div className="flex flex-col items-center justify-center animate-in zoom-in-95 fade-in duration-[800ms] ease-out">
              <div className="w-[110px] h-[110px] mb-2 transform transition-transform duration-1000">
                 <img src="/Circular-favicon.png" alt="Plater Logo" className="w-full h-full object-contain drop-shadow-2xl" />
              </div>
              <span className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.75rem] tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#191c1d] to-[#5a5c63]">
                Plater
              </span>
              {isLoading && (
                <div className="mt-8 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#191c1d]/40 animate-[bounce_1s_infinite_-0.3s]" />
                  <div className="w-2 h-2 rounded-full bg-[#191c1d]/40 animate-[bounce_1s_infinite_-0.15s]" />
                  <div className="w-2 h-2 rounded-full bg-[#191c1d]/40 animate-[bounce_1s_infinite_0s]" />
                </div>
              )}
            </div>
          </div>
          <script dangerouslySetInnerHTML={{ __html: `
            if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('splash_shown_${restaurantId}')) {
              var el = document.getElementById('splash-overlay');
              if (el) el.style.display = 'none';
            }
          `}} />
        </>
      )}

      <Navbar 
        restaurantName={restaurant.name} 
        logoUrl={restaurant.logoUrl} 
        tableName={tableInfo?.name} 
      />

      <main className="max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] mx-auto">
        {/* Hide banner for now */}
        {/* {!searchQuery && activeFilters.size === 0 && (
          <div className="md:rounded-2xl md:overflow-hidden md:mx-4 md:mt-2 md:shadow-[0px_8px_24px_rgba(25,28,29,0.08)]">
            <HeroCarousel items={featuredItems} restaurantId={restaurantId} />
          </div>
        )} */}

        <CategoryTabs
          categories={categories.map((c: MenuCategory) => ({ id: c.id, name: c.name }))}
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
            filteredCategories.map((category: MenuCategory) => (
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
              .flatMap((c: MenuCategory) => c.items)
              .find((i: MenuItem) => i.id === selectedItemId)!
          }
          restaurant={restaurant}
          onClose={() => setSelectedItemId(null)}
        />
      )}
    </div>
  );
};
