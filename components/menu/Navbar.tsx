"use client";

import React from "react";

interface NavbarProps {
  restaurantName: string;
}

export const Navbar: React.FC<NavbarProps> = ({ restaurantName }) => {
  return (
    <div className="sticky top-0 z-50 h-[60px] flex items-center justify-center bg-[#f8f9fa] border-b border-black/[0.06]">
      <div className="w-full max-w-[448px] md:max-w-[640px] lg:max-w-[720px] xl:max-w-[800px] flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white shadow-[0px_4px_12px_rgba(25,28,29,0.06)] flex items-center justify-center">
            <img src="/Circular-favicon.png" alt="Plater" className="w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-manrope)] font-extrabold text-[0.9375rem] text-[#191c1d] leading-[1.2] tracking-[-0.01em]">
              {restaurantName}
            </span>
            <span className="font-[family-name:var(--font-inter)] font-normal text-[0.6rem] text-[#7c839b] italic">
              powered by Plater
            </span>
          </div>
        </div>

        <button className="w-9 h-9 rounded-full bg-[#f3f4f5] border-none flex items-center justify-center cursor-pointer text-[#45464d]">
          <span className="material-symbols-outlined text-[1.125rem]">
            person
          </span>
        </button>
      </div>
    </div>
  );
};
