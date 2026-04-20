"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Orders", href: "/orders", icon: "list_alt" },
  { label: "Tables", href: "/tables", icon: "grid_view" },
  { label: "Menu", href: "/menu", icon: "menu_book" },
  { label: "Analytics", href: "/analytics", icon: "insights" },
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
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-[family-name:var(--font-inter)]">
      <style>{`
        .nav-item { transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
        .nav-item:hover { color: #000000; background: rgba(0,0,0,0.04); }
        .nav-item.active { color: #ffffff; background: #000000; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .glass-nav { background: rgba(255, 255, 255, 0.82); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
      `}</style>

      {/* Top Header Navbar */}
      <header className="glass-nav sticky top-0 z-50 h-16 border-b border-[#f1f3f5] w-full flex items-center">
        <div className="px-6 md:px-10 flex items-center justify-between w-full">
          {/* Left: Logo and Name */}
          <Link href="/orders" className="flex items-center gap-2.5 no-underline group">
            <img src="/Circular-favicon.png" alt="Plater" className="w-9 h-9 transition-transform group-hover:scale-105" />
            <span className="text-xl font-extrabold tracking-tight font-[family-name:var(--font-manrope)] text-black">
              Plater
            </span>
          </Link>

          {/* Right: User Icon and Info */}
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-sm font-bold text-black leading-none">
                {user?.firstName} {user?.lastName}
              </span>
              <span className="text-[0.65rem] font-semibold text-[#7c839b] uppercase tracking-wider">
                {restaurant?.name || "Partner"}
              </span>
            </div>
            
            <Link href="/settings" className="relative group no-underline">
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-black text-xs border-2 border-white shadow-sm transition-all group-hover:scale-105 group-hover:shadow-md active:scale-95">
                {user?.firstName?.[0] || user?.lastName?.[0] ||'U'}
              </div>
            </Link>
          </div>
        </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
