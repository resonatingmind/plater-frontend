"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthGuard from "@/components/auth/AuthGuard";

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

  useEffect(() => {
    const storedUser = localStorage.getItem("plater_user");
    const storedRestaurant = localStorage.getItem("plater_restaurant");
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedRestaurant) setRestaurant(JSON.parse(storedRestaurant));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("plater_token");
    localStorage.removeItem("plater_user");
    localStorage.removeItem("plater_restaurant");
    window.location.href = "/login";
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-[#f8f9fa] flex font-[family-name:var(--font-inter)]">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex w-64 bg-white border-r border-[#f1f3f5] flex-col sticky top-0 h-screen z-40">
          <div className="p-6">
            <Link href="/orders" className="flex items-center gap-3 no-underline group mb-10">
              <img src="/Circular-favicon.png" alt="Plater" className="w-9 h-9 transition-transform group-hover:scale-105" />
              <span className="text-xl font-extrabold tracking-tight font-[family-name:var(--font-manrope)] text-black">
                Plater
              </span>
            </Link>

            <div className="flex flex-col gap-1.5">
              {sidebarItems.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl no-underline text-[0.9375rem] font-bold transition-all duration-200 ${
                      isActive 
                        ? "bg-black text-white shadow-md" 
                        : "text-[#7c839b] hover:bg-black/5 hover:text-black"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[1.25rem]">
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-auto p-6 border-t border-[#f1f3f5]">
             <button 
               onClick={handleLogout}
               className="w-full flex items-center gap-3 px-4 py-3 text-[#ff4d4d] hover:bg-red-50 rounded-xl transition-colors font-bold text-[0.9375rem] border-none bg-transparent cursor-pointer"
             >
               <span className="material-symbols-outlined text-[1.25rem]">logout</span>
               Sign Out
             </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          {/* Top Header */}
          <header className="h-16 border-b border-[#f1f3f5] w-full flex items-center bg-white/80 backdrop-blur-md flex-shrink-0">
            <div className="px-6 md:px-10 flex items-center justify-between w-full">
              <div className="md:hidden">
                <Link href="/orders" className="flex items-center gap-2.5 no-underline">
                  <img src="/Circular-favicon.png" alt="Plater" className="w-8 h-8" />
                  <span className="text-lg font-black font-[family-name:var(--font-manrope)] text-black">Plater</span>
                </Link>
              </div>
              
              <div className="flex-1"></div>

              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end hidden sm:flex text-right">
                  <span className="text-sm font-bold text-black leading-none">
                    {user?.firstName} {user?.lastName}
                  </span>
                  <span className="text-[0.65rem] font-semibold text-[#7c839b] uppercase tracking-wider">
                    {restaurant?.name || "Partner"}
                  </span>
                </div>
                <Link href="/settings" className="relative group no-underline">
                  <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-black text-xs border-2 border-white shadow-sm transition-all group-hover:scale-105">
                    {user?.firstName?.[0] || 'U'}
                  </div>
                </Link>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-6 md:p-10">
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
