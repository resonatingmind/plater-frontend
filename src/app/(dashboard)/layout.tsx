"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Orders", href: "/orders", icon: "list_alt" },
  { label: "Kitchen", href: "/kitchen", icon: "restaurant" },
  { label: "Tables", href: "/tables", icon: "grid_view" },
  { label: "Menu", href: "/menu", icon: "menu_book" },
  { label: "Upselling", href: "/upselling", icon: "trending_up" },
  { label: "Promotions", href: "/promotions", icon: "campaign" },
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
    <div className="flex min-h-screen bg-[#f8f9fa] font-[family-name:var(--font-inter)] text-[#191c1d]">
      <style>{`
        .sidebar-item { transition: all 0.2s ease; }
        .sidebar-item:hover { background: rgba(255,255,255,0.08); }
        .sidebar-item.active { background: #ffffff; color: #000000; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
      `}</style>

      {/* Sidebar */}
      <aside className="w-[280px] bg-[#000000] text-white p-6 hidden md:flex flex-col gap-8 shadow-2xl relative z-20">
        <div className="flex items-center gap-3 px-2">
          <img src="/Circular-favicon.png" alt="Plater" className="w-8 h-8 invert brightness-100" />
          <h1 className="text-xl font-extrabold tracking-tight font-[family-name:var(--font-manrope)]">Plater Admin</h1>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`sidebar-item flex items-center gap-3.5 px-4 py-3 rounded-2xl cursor-pointer no-underline text-[0.9375rem] font-semibold ${isActive ? 'active' : 'text-[#7c839b]'}`}
              >
                <span className={`material-symbols-outlined text-[1.25rem] ${isActive ? 'text-black' : 'text-[#7c839b]'}`}>
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-sm">
              {user?.firstName?.[0] || 'O'}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold truncate max-w-[150px]">{user?.firstName} {user?.lastName}</span>
              <span className="text-[0.7rem] text-[#7c839b] truncate max-w-[150px]">{restaurant?.name || 'Owner'}</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 text-[#ff4d4d] hover:bg-red-500/10 rounded-xl transition-colors font-semibold text-sm border-none bg-transparent cursor-pointer"
          >
            <span className="material-symbols-outlined text-[1.125rem]">logout</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 px-6 py-4 flex justify-between items-center border-b border-[#f1f3f5]">
           <div className="flex flex-col">
              <h2 className="text-[1.25rem] font-extrabold m-0 font-[family-name:var(--font-manrope)]">
                {navItems.find(i => pathname === i.href)?.label || 'Dashboard'}
              </h2>
              <p className="text-[0.75rem] text-[#7c839b] m-0 font-medium">Welcome back, {user?.firstName}!</p>
           </div>
           
           <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-[0.75rem] font-bold border border-green-100">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                {restaurant?.isLive ? 'Live' : 'System Ready'}
              </div>
              <button className="material-symbols-outlined p-2 text-[#7c839b] hover:bg-[#f1f3f5] rounded-full transition-colors border-none bg-transparent cursor-pointer">
                notifications
              </button>
           </div>
        </header>

        <div className="p-6 md:p-8 flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
