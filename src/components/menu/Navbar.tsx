"use client";

import React from "react";
import Link from "next/link";

interface NavbarProps {
  restaurantName: string;
  logoUrl?: string | null;
  tableName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ restaurantName, logoUrl, tableName }) => {
  return (
    <div className="sticky top-0 z-50 h-20 flex items-center justify-center bg-white/80 backdrop-blur-xl border-b border-[#f3f4f5]">
      <div className="w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] flex items-center justify-between px-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center overflow-hidden border border-[#f3f4f5]">
            {logoUrl ? (
              <img src={logoUrl} alt={restaurantName} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 italic font-black text-gray-300 text-xl">
                 {restaurantName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-manrope)] font-black text-[1.125rem] text-black leading-tight tracking-tight">
              {restaurantName}
            </span>
            <div className="flex items-center gap-1 opacity-80 scale-90 origin-left -mt-0.5 ml-0.4">
              <span className="font-[family-name:var(--font-inter)] font-bold text-[0.6rem] text-[#76777d] uppercase tracking-wider">
                Powered by
              </span>
              <img src="/Circular-favicon.png" alt="Plater" className="w-3.5 h-3.5 object-contain" />
              <span className="font-[family-name:var(--font-manrope)] font-black text-[0.75rem] text-[#fd8b00] tracking-tighter">
                Plater
              </span>
            </div>
          </div>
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
