"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface NavbarProps {
  restaurantName?: string;
  logoUrl?: string | null;
  tableName?: string;
  showBackButton?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ tableName, showBackButton }) => {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-50 h-16 flex items-center justify-center bg-white/95 backdrop-blur-xl border-b border-[#f3f4f5] transition-transform duration-300">
      <div className="w-full max-w-[1200px] flex items-center justify-between px-5 md:px-10 lg:px-16">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <button 
              onClick={() => router.back()}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors active:scale-90 -ml-2"
            >
              <span className="material-symbols-outlined text-[1.25rem] text-black font-bold">
                arrow_back
              </span>
            </button>
          )}
          
          <Link href="/r" className="flex items-center gap-3 active:scale-95 transition-transform">
            <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center overflow-hidden border border-[#f3f4f5] shadow-sm">
              <img src="/Circular-favicon.png" alt="Plater" className="w-10 h-10 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-manrope)] font-black text-[1.25rem] text-black leading-tight tracking-tight">
                Plater
              </span>
              <span className="font-[family-name:var(--font-inter)] font-bold text-[0.6rem] text-[#76777d] uppercase tracking-[0.2em] -mt-0.5 opacity-60">
                Premium Dining
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {tableName && (
            <div className="bg-[#F15E22] text-white text-[0.65rem] font-black px-3 py-1.5 rounded-xl shadow-[0px_4px_12px_rgba(253,139,0,0.15)] flex items-center gap-1.5">
               {tableName.toUpperCase()}
            </div>
          )}
          <Link 
            href="/profile"
            className="w-11 h-11 rounded-2xl bg-white border border-[#f3f4f5] shadow-sm flex items-center justify-center cursor-pointer text-[#191c1d] hover:bg-[#f8f9fa] hover:border-[#e1e2e3] transition-all duration-200 active:scale-95 group"
          >
            <span className="material-symbols-outlined text-[1.5rem] group-hover:scale-110 transition-transform">
              person_2
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

