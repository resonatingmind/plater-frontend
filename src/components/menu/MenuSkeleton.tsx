"use client";

import React from "react";

const MenuItemCardSkeleton = () => (
  <div className="flex gap-4 py-5 px-4 bg-white border-b border-[#f3f4f5]/30">
    <div className="flex-1 flex flex-col min-w-0">
      <div className="flex items-start gap-2 mb-2">
        <div className="w-3 h-3 bg-gray-100 rounded-[2px] mt-1 flex-shrink-0 animate-pulse" />
        <div className="w-2/3 h-5 bg-gray-100 rounded-lg animate-pulse" />
      </div>
      <div className="w-full h-3 bg-gray-50 rounded-md mb-2 animate-pulse" />
      <div className="w-4/5 h-3 bg-gray-50 rounded-md mb-4 animate-pulse" />
      <div className="mt-auto flex items-center gap-2">
        <div className="w-16 h-6 bg-gray-100 rounded-lg animate-pulse" />
      </div>
    </div>
    <div className="relative w-28 flex-shrink-0 flex flex-col items-center">
      <div className="w-24 h-24 bg-gray-100 rounded-2xl animate-pulse shadow-sm" />
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-9 bg-white border border-[#f3f4f5] rounded-xl animate-pulse" />
    </div>
  </div>
);

const MenuSkeleton = () => {
  return (
    <div className="min-h-screen bg-[#f8f9fa] animate-in fade-in duration-500">
      {/* Navbar Skeleton */}
      <div className="sticky top-0 z-50 h-20 bg-white/80 backdrop-blur-xl border-b border-[#f3f4f5] flex items-center justify-center">
        <div className="w-full max-w-[800px] flex items-center justify-between px-5">
           <div className="flex items-center gap-3">
             <div className="w-11 h-11 bg-gray-100 rounded-xl animate-pulse" />
             <div className="flex flex-col gap-1">
               <div className="w-20 h-5 bg-gray-100 rounded-md animate-pulse" />
               <div className="w-12 h-2.5 bg-gray-50 rounded-md animate-pulse opacity-60" />
             </div>
           </div>
           <div className="w-11 h-11 bg-gray-100 rounded-2xl animate-pulse" />
        </div>
      </div>

      <div className="max-w-[448px] md:max-w-[800px] mx-auto">
        {/* Category Tabs Skeleton */}
        <div className="flex gap-4 px-5 py-4 overflow-hidden border-b border-[#f3f4f5] bg-white">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="flex-shrink-0 w-24 h-9 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>

        {/* Search & Filter Skeleton */}
        <div className="px-5 py-4 flex gap-3">
          <div className="flex-1 h-12 bg-white rounded-2xl border border-[#f3f4f5] animate-pulse" />
          <div className="w-12 h-12 bg-white rounded-2xl border border-[#f3f4f5] animate-pulse" />
        </div>

        {/* Categories & Items */}
        {[1, 2].map(cat => (
          <div key={cat} className="pt-6">
            <div className="flex items-center justify-between px-5 py-3 mb-2">
              <div className="w-32 h-7 bg-gray-100 rounded-lg animate-pulse" />
              <div className="w-16 h-5 bg-gray-50 rounded-md animate-pulse" />
            </div>
            {[1, 2, 3].map(item => (
              <MenuItemCardSkeleton key={`${cat}-${item}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuSkeleton;
