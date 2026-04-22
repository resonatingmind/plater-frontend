"use client";

import React from "react";
import Link from "next/link";

interface NavbarProps {
  restaurantName: string;
  tableId?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ restaurantName, tableId }) => {
  return (
    <div className="sticky top-0 z-50 h-16 flex items-center justify-center bg-white/80 backdrop-blur-xl border-b border-[#f3f4f5]">
      <div className="w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] flex items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.06)] flex items-center justify-center p-1 border border-[#f3f4f5]">
            <img src="/Circular-favicon.png" alt="Plater" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-[family-name:var(--font-manrope)] font-extrabold text-[1rem] text-black leading-tight tracking-tight">
                {restaurantName}
              </span>
              {tableId && (
                <span className="bg-[#fd8b00]/10 text-[#fd8b00] text-[0.625rem] font-bold px-2 py-0.5 rounded-sm">
                  Table {tableId}
                </span>
              )}
            </div>
            <span className="font-[family-name:var(--font-inter)] font-medium text-[0.625rem] text-[#76777d] uppercase tracking-wider">
              Concierge by Plater
            </span>
          </div>
        </div>

        <Link 
          href="/profile"
          className="w-10 h-10 rounded-full bg-[#f3f4f5] border-none flex items-center justify-center cursor-pointer text-black hover:bg-[#e1e2e3] transition-colors"
        >
          <span className="material-symbols-outlined text-[1.25rem]">
            person
          </span>
        </Link>
      </div>
    </div>
  );
};
