"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthGuard from "@/components/auth/AuthGuard";
import { ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import apiClient from "@/services/apiClient";
import toast from "react-hot-toast";

const sidebarItems = [
  { label: "Analytics", href: "/analytics", icon: "analytics" },
  { label: "Orders", href: "/orders", icon: "list_alt" },
  { label: "Menu", href: "/menu", icon: "menu_book" },
  { label: "Tables", href: "/tables", icon: "grid_view" },
];

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [restaurant, setRestaurant] = useState<any>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // 1. Initial load from localStorage for immediate UI
    const storedUser = localStorage.getItem("plater_user");
    const storedRestaurant = localStorage.getItem("plater_restaurant");
    const collapsed = localStorage.getItem("plater_sidebar_collapsed") === "true";
    
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedRestaurant) setRestaurant(JSON.parse(storedRestaurant));
    setIsSidebarCollapsed(collapsed);

    // 2. Background fetch to get fresh data (including logoUrl)
    const fetchFreshData = async () => {
      try {
        const [userRes, restaurantRes] = await Promise.all([
          apiClient.get("/user/me"),
          apiClient.get("/restaurant/me")
        ]);
        
        const freshUser = userRes.data;
        const freshRestaurant = restaurantRes.data;
        
        setUser(freshUser);
        setRestaurant(freshRestaurant);
        
        // Sync back to localStorage
        localStorage.setItem("plater_user", JSON.stringify(freshUser));
        localStorage.setItem("plater_restaurant", JSON.stringify(freshRestaurant));
      } catch (err) {
        console.warn("[OwnerLayout] Failed to refresh data:", err);
      }
    };

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    fetchFreshData();

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle click outside for profile dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isProfileDropdownOpen) {
        const dropdown = document.getElementById('profile-dropdown');
        const button = document.getElementById('profile-button');
        if (dropdown && !dropdown.contains(event.target as Node) && !button?.contains(event.target as Node)) {
          setIsProfileDropdownOpen(false);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isProfileDropdownOpen]);

  const toggleSidebar = () => {
    const newState = !isSidebarCollapsed;
    setIsSidebarCollapsed(newState);
    localStorage.setItem("plater_sidebar_collapsed", String(newState));
  };

  const handleLogout = () => {
    localStorage.removeItem("plater_token");
    localStorage.removeItem("plater_user");
    localStorage.removeItem("plater_restaurant");
    window.location.href = "/login";
  };

  if (!isMounted) return null;

  return (
    <AuthGuard>
      <div className="min-h-screen bg-[#f8f9fa] flex font-[family-name:var(--font-inter)]">
        {/* Desktop Sidebar */}
        <aside 
          className={`hidden md:flex ${isSidebarCollapsed ? 'w-20' : 'w-64'} bg-white border-r border-[#f1f3f5] flex-col sticky top-0 h-screen z-40 transition-all duration-300 ease-in-out`}
        >
          <div className="p-4 flex flex-col h-full">
            <div className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'} mb-10`}>
              <Link href="/analytics" className="flex items-center gap-3 no-underline group">
                <img src="/Circular-favicon.png" alt="Plater" className="w-9 h-9 transition-transform group-hover:scale-105" />
                {!isSidebarCollapsed && (
                  <span className="text-xl font-extrabold tracking-tight font-[family-name:var(--font-manrope)] text-black">
                    Plater
                  </span>
                )}
              </Link>
              
              {!isSidebarCollapsed && (
                <button 
                  onClick={toggleSidebar}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-black transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
              )}
            </div>

            {isSidebarCollapsed && (
              <button 
                onClick={toggleSidebar}
                className="mb-6 mx-auto p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-black transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            )}

            <div className="flex flex-col gap-1.5">
              {sidebarItems.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={isSidebarCollapsed ? item.label : ""}
                    className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-3 px-4'} py-3 rounded-xl no-underline text-[0.9375rem] font-bold transition-all duration-200 ${
                      isActive 
                        ? "bg-black text-white shadow-md" 
                        : "text-[#7c839b] hover:bg-black/5 hover:text-black"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[1.25rem] shrink-0">
                      {item.icon}
                    </span>
                    {!isSidebarCollapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>

            <div className="mt-auto pt-6 border-t border-[#f1f3f5]">
               <button 
                 onClick={handleLogout}
                 title={isSidebarCollapsed ? "Sign Out" : ""}
                 className={`w-full flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-3 px-4'} py-3 text-[#ff4d4d] hover:bg-red-50 rounded-xl transition-colors font-bold text-[0.9375rem] border-none bg-transparent cursor-pointer`}
               >
                 <span className="material-symbols-outlined text-[1.25rem] shrink-0">logout</span>
                 {!isSidebarCollapsed && <span>Sign Out</span>}
               </button>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          {/* Top Header */}
          <header className="h-16 border-b border-[#f1f3f5] w-full flex items-center bg-white/95 backdrop-blur-md flex-shrink-0 relative z-50">
            <div className="px-6 md:px-10 flex items-center justify-between w-full">
              <div className="md:hidden">
                <Link href="/analytics" className="flex items-center gap-2.5 no-underline">
                  <img src="/Circular-favicon.png" alt="Plater" className="w-8 h-8" />
                  <span className="text-lg font-black font-[family-name:var(--font-manrope)] text-black">Plater</span>
                </Link>
              </div>
              
              <div className="flex-1"></div>
              
              <div className="flex items-center gap-6">
                {/* Shop Status Toggle */}
                <div className="flex items-center gap-3 bg-[#f8f9fa] px-4 py-1.5 rounded-2xl border border-[#f1f3f5] hover:border-black/10 transition-all">
                  <div className="flex flex-col">
                    <span className="text-[0.6rem] font-bold text-[#7c839b] uppercase tracking-widest leading-none mb-1">Shop Status</span>
                    <span className={`text-[0.65rem] font-black uppercase ${restaurant?.isActive ? 'text-green-600' : 'text-red-500'}`}>
                      {restaurant?.isActive ? 'Open' : 'Closed'}
                    </span>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center group">
                    <input 
                      type="checkbox" 
                      checked={restaurant?.isActive || false} 
                      onChange={async (e) => {
                        const newStatus = e.target.checked;
                        const previousStatus = restaurant?.isActive;
                        
                        // Optimistic update
                        setRestaurant((prev: any) => ({ ...prev, isActive: newStatus }));
                        
                        try {
                          const response = await apiClient.put("/restaurant", { isActive: newStatus });
                          const updatedRestaurant = response.data;
                          
                          setRestaurant(updatedRestaurant);
                          localStorage.setItem("plater_restaurant", JSON.stringify(updatedRestaurant));
                          
                          toast.success(newStatus ? "Shop is now Open" : "Shop is now Closed");
                        } catch (err: any) {
                          // Rollback on error
                          setRestaurant((prev: any) => ({ ...prev, isActive: previousStatus }));
                          console.error("Failed to update shop status", err);
                          
                          const errorMsg = err.response?.data?.message || "Failed to update shop status";
                          toast.error(errorMsg);
                        }
                      }}
                      className="peer sr-only" 
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all after:content-[''] peer-checked:bg-black peer-checked:after:translate-x-full peer-checked:after:bg-white group-active:scale-95 transition-transform"></div>
                  </label>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end hidden sm:flex text-right">
                    <span className="text-sm font-bold text-black leading-none mt-1.5">
                      {restaurant?.name || "Partner"}
                    </span>
                    <span className="text-[0.5rem] font-semibold text-[#7c839b] uppercase tracking-wider">
                      {user?.firstName} {user?.lastName}
                    </span>
                  </div>
                  
                  <div className="relative">
                    <Link 
                      href="/settings" 
                      id="profile-button"
                      onClick={(e) => {
                        if (isMobile) {
                          e.preventDefault();
                          setIsProfileDropdownOpen(!isProfileDropdownOpen);
                        }
                      }}
                      className="relative group no-underline block"
                    >
                      <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-black text-xs border-2 border-white shadow-sm transition-all group-hover:scale-105 active:scale-95 overflow-hidden">
                        {restaurant?.logoUrl ? (
                          <img src={restaurant.logoUrl} alt={restaurant.name} className="w-full h-full object-cover" />
                        ) : (
                          restaurant?.name?.[0]?.toUpperCase() || user?.firstName?.[0]?.toUpperCase() || 'U'
                        )}
                      </div>
                    </Link>

                    {isProfileDropdownOpen && isMobile && (
                      <div 
                        id="profile-dropdown"
                        className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-[#f1f3f5] z-[150] overflow-hidden py-2 animate-in fade-in zoom-in-95 duration-200 origin-top-right md:hidden"
                      >
                        <div className="px-4 py-3 border-b border-[#f1f3f5] mb-1">
                          <p className="text-[0.65rem] font-bold text-[#7c839b] uppercase tracking-widest mb-0.5">Account</p>
                          <p className="text-sm font-black text-black truncate">{restaurant?.name || "Partner"}</p>
                          <p className="text-[0.7rem] text-[#7c839b] font-medium truncate">{user?.email}</p>
                        </div>
                        
                        <Link 
                          href="/settings"
                          onClick={() => setIsProfileDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-black hover:bg-black/5 transition-colors no-underline group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[1.1rem]">settings</span>
                          </div>
                          <span className="text-[0.9375rem] font-bold">Settings</span>
                        </Link>
                        
                        <button 
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            handleLogout();
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-[#ff4d4d] hover:bg-red-50 transition-colors border-none bg-transparent cursor-pointer group text-left"
                        >
                          <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center group-hover:bg-[#ff4d4d] group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[1.1rem]">logout</span>
                          </div>
                          <span className="text-[0.9375rem] font-bold">Sign Out</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-4 md:p-10">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>

          {/* Mobile Bottom Navigation */}
          <footer className="md:hidden fixed bottom-0 left-0 right-0 h-[52px] z-50 flex items-center justify-around px-2 bg-white border-t border-[#f1f3f5] shadow-[0_-8px_24px_rgba(0,0,0,0.05)]">
            {sidebarItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center justify-center flex-1 h-full no-underline transition-all duration-200 active:scale-95 group"
                >
                  <div className={`flex flex-col items-center justify-center w-[85%] py-1.5 rounded-lg transition-all ${
                    isActive ? "bg-black text-white" : "bg-transparent text-[#7c839b]"
                  }`}>
                    <span className="material-symbols-outlined text-[1.25rem]">
                      {item.icon}
                    </span>
                    <span className="text-[0.55rem] font-bold tracking-tight">
                      {item.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </footer>
          
          {/* Spacer for mobile bottom nav to prevent content cut-off */}
          <div className="h-[52px] md:hidden" aria-hidden="true"></div>
        </div>
      </div>
    </AuthGuard>
  );
}
