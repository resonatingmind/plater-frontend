"use client";

import React, { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/menu/Navbar";
const HeroCarousel = dynamic(() => import("@/components/menu/HeroCarousel").then(m => m.HeroCarousel));
import { CategoryTabs } from "@/components/menu/CategoryTabs";
import { SearchAndFilter } from "@/components/menu/SearchAndFilter";
import { CategorySection } from "@/components/menu/CategorySection";
import { CheckoutBar } from "@/components/menu/CheckoutBar";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { Restaurant, MenuCategory, MenuItem } from "@/types/menu";
import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";
const ItemDetailClient = dynamic(() => import("@/components/menu/ItemDetailSheet").then(m => m.ItemDetailClient));
import { EmptyState } from "@/components/menu/EmptyState";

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
  const { setRestaurantAndTable, getItemCount, getSubtotal } = useCartStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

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

  // Scroll visibility state
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [isSearchVisible, setIsSearchVisible] = useState(true);
  const isNavbarVisibleRef = React.useRef(true);
  const isSearchVisibleRef = React.useRef(true);
  const lastScrollY = React.useRef(0);
  const lastToggleTime = React.useRef(0);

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
      const tableNameDisplay = tableInfo?.name || (tableId ? `Table ${tableId}` : null);
      
      setRestaurantAndTable(
        restaurant.id,
        restaurant.slug,
        restaurant.name,
        tableToken,
        tableNameDisplay
      );
    }
  }, [restaurant?.id, restaurant?.slug, tableId, tableInfo, setRestaurantAndTable]);

  // Splash overlay immediate suppression if already shown
  useEffect(() => {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(`splash_shown_${restaurantId}`)) {
      const el = document.getElementById('splash-overlay');
      if (el) el.style.display = 'none';
      setIsSplashRendered(false);
    }
  }, [restaurantId]);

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

  const clearFilters = () => {
    setActiveFilters(new Set());
    setSearchQuery("");
    setSortBy("default");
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

  const handleCategoryClick = React.useCallback((id: string) => {
    setActiveCategoryId(id);
    const element = document.getElementById(id);
    if (element) {
      isScrollingRef.current = true;
      const offset = (isNavbarVisible ? 64 : 0) + (isSearchVisible ? 114 : 54);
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
  }, [isNavbarVisible, isSearchVisible]);

  const handleItemClick = React.useCallback((id: string) => {
    setSelectedItemId(id);
  }, []);

  const categoryTabsData = useMemo(() => 
    categories.map((c: MenuCategory) => ({ id: c.id, name: c.name })),
    [categories]
  );

  const activeCategoryIdRef = React.useRef(activeCategoryId);
  activeCategoryIdRef.current = activeCategoryId;

  useEffect(() => {
    if (categories.length === 0) return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const now = Date.now();
      const diff = currentScrollY - lastScrollY.current;
      
      // Throttle toggles to prevent oscillation (300ms lock)
      if (now - lastToggleTime.current > 300) {
        if (currentScrollY > lastScrollY.current && currentScrollY > 150) {
          // Scrolling down - Hide
          if (isNavbarVisibleRef.current) {
            setIsNavbarVisible(false);
            setIsSearchVisible(false);
            isNavbarVisibleRef.current = false;
            isSearchVisibleRef.current = false;
            lastToggleTime.current = now;
          }
        } else if (currentScrollY < lastScrollY.current - 25 || currentScrollY < 50) {
          // Scrolling up - Show (larger threshold)
          if (!isNavbarVisibleRef.current) {
            setIsNavbarVisible(true);
            setIsSearchVisible(true);
            isNavbarVisibleRef.current = true;
            isSearchVisibleRef.current = true;
            lastToggleTime.current = now;
          }
        }
      }
      
      lastScrollY.current = currentScrollY;

      if (isScrollingRef.current) return;
      
      const scrollPosition = currentScrollY + (isNavbarVisibleRef.current ? 178 : 114) + 10;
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
      <div className="flex flex-col min-h-[100dvh] bg-[#f8f9fa]">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-8">
          <EmptyState 
            title="Restaurant Not Found"
            description="The restaurant you are looking for doesn't exist or has been removed from Plater. Explore our premium selection of dining options."
            icon="storefront_off"
            actionLabel="Explore Restaurants"
            onAction={() => router.push("/r")}
          />
        </main>
      </div>
    );
  }

  if (!restaurant.acceptingOrders) {
    return (
      <div className="flex flex-col min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] selection:bg-[#fd8b00]/20">
        <Navbar 
          restaurantName={restaurant.name} 
          logoUrl={restaurant.logoUrl} 
          tableName={tableInfo?.name} 
        />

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

        <div className="h-[80px]" />
        <BottomTabBar restaurantId={restaurantId} />
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-zinc-200 border-t-black rounded-full animate-spin" />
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
        </>
      )}

      <div className={`transition-transform duration-300 fixed top-0 left-0 right-0 z-50 ${isNavbarVisible ? "translate-y-0" : "-translate-y-full"}`}>
        <Navbar 
          restaurantName={restaurant.name} 
          logoUrl={restaurant.logoUrl} 
          tableName={tableInfo?.name} 
        />
      </div>

      {/* Spacer to prevent layout shift since Navbar is now fixed */}
      <div className="h-16" />

      <main 
        className="max-w-[1200px] mx-auto pb-8"
        style={{ 
          "--sticky-offset": isNavbarVisible ? (isSearchVisible ? "178px" : "118px") : (isSearchVisible ? "114px" : "54px") 
        } as any}
      >
        <div className="px-5 md:px-10 lg:px-16 pt-6 pb-2">
          <h1 className="font-[family-name:var(--font-manrope)] font-black text-3xl text-black tracking-tight">
            {restaurant.name}
          </h1>
          <p className="text-[#76777d] text-xs mt-0.5">
            Browse our menu and order online
          </p>
        </div>

        <div 
          className="sticky z-40 bg-white/95 backdrop-blur-md border-b border-[#f3f4f5] shadow-sm transition-all duration-300"
          style={{ top: isNavbarVisible ? "64px" : "0px" }}
        >
          <CategoryTabs
            categories={categoryTabsData}
            activeCategoryId={activeCategoryId}
            onCategoryClick={handleCategoryClick}
          />

          <div className={`transition-all duration-300 ${isSearchVisible ? "max-h-[160px] opacity-100 overflow-visible" : "max-h-0 opacity-0 overflow-hidden"}`}>
            <SearchAndFilter
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              activeFilters={activeFilters}
              toggleFilter={toggleFilter}
              clearFilters={clearFilters}
              sortBy={sortBy}
              setSortBy={setSortBy}
              resultsCount={
                searchQuery || activeFilters.size > 0 ? totalResultsCount : undefined
              }
            />
          </div>
        </div>

        <div>
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category: MenuCategory) => (
              <CategorySection
                key={category.id}
                category={category}
                onItemClick={handleItemClick}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <EmptyState 
                title="No items found"
                description="We couldn't find anything matching your search or filters. Try using different keywords or clearing some filters."
                icon="flatware"
                secondaryActionLabel="Clear all filters"
                onSecondaryAction={() => {
                  setSearchQuery("");
                  setActiveFilters(new Set());
                }}
              />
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
