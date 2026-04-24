"use client";

import React from "react";

const Shimmer = ({ className }: { className: string }) => (
  <div className={`skeleton-shimmer rounded-md ${className}`} />
);

const MenuItemRowSkeleton = () => (
  <div className="bg-white rounded-2xl border border-[#f1f3f5] p-3 md:p-4 flex flex-col md:flex-row md:items-center gap-3">
    <div className="flex items-center gap-3 flex-1">
      {/* Drag Handle */}
      <div className="w-4 h-6 bg-gray-50 rounded animate-pulse shrink-0" />
      
      {/* Image */}
      <Shimmer className="w-16 h-16 rounded-xl shrink-0" />
      
      {/* Content */}
      <div className="flex-1 min-w-0 pr-2 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-sm bg-gray-100 animate-pulse shrink-0" />
          <Shimmer className="w-1/3 h-5 rounded" />
        </div>
        <Shimmer className="w-4/5 h-3 rounded" />
        <Shimmer className="w-12 h-4 rounded" />
      </div>
    </div>
    
    {/* Actions */}
    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 border-[#f1f3f5] pt-3 md:pt-0 mt-1 md:mt-0">
      <div className="flex items-center gap-2">
        <Shimmer className="w-16 h-4 rounded-full" />
        <Shimmer className="w-9 h-5 rounded-full" />
      </div>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-gray-50 animate-pulse" />
        <div className="w-8 h-8 rounded-xl bg-gray-50 animate-pulse" />
      </div>
    </div>
  </div>
);

const CategoryItemSkeleton = ({ isActive = false }: { isActive?: boolean }) => (
  <div className={`flex items-center gap-2 p-3 rounded-xl ${isActive ? 'bg-gray-100' : ''}`}>
    <div className="w-4 h-4 bg-gray-50 rounded animate-pulse" />
    <Shimmer className="flex-1 h-4 rounded" />
    <div className="w-4 h-4 bg-gray-50 rounded-full animate-pulse" />
  </div>
);

const MenuManagementSkeleton = () => {
  return (
    <div className="relative min-h-[calc(100vh-160px)] animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex items-center justify-between gap-6 mb-12">
        <div className="flex-1 min-w-0">
          <Shimmer className="w-48 h-10 mb-3 rounded-xl" />
          <Shimmer className="w-64 h-5 rounded-lg" />
        </div>
        <Shimmer className="w-40 h-14 rounded-2xl hidden sm:block" />
        <Shimmer className="w-14 h-14 rounded-2xl sm:hidden" />
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* LEFT PANEL: Categories */}
        <div className="w-full lg:w-[280px] shrink-0">
          <div className="bg-white rounded-[2.5rem] p-6 shadow-xl border border-[#f1f3f5] lg:sticky lg:top-8">
            <div className="mb-6">
               <Shimmer className="w-20 h-3 rounded" />
            </div>
            <div className="flex flex-col gap-2">
              <CategoryItemSkeleton isActive={true} />
              <CategoryItemSkeleton />
              <CategoryItemSkeleton />
              <CategoryItemSkeleton />
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Items */}
        <div className="flex-1 min-w-0 w-full">
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-[#f1f3f5] overflow-hidden flex flex-col">
            {/* Item List Header */}
            <div className="p-6 border-b border-[#f1f3f5] flex flex-col gap-4 lg:flex-row lg:items-center justify-between">
              <div>
                <Shimmer className="w-32 h-8 mb-2 rounded-lg" />
                <Shimmer className="w-16 h-4 rounded" />
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <Shimmer className="flex-1 md:w-64 h-10 rounded-xl" />
                <Shimmer className="w-10 h-10 rounded-xl" />
              </div>
            </div>
            
            {/* Items Area */}
            <div className="w-full p-4 md:p-6 bg-[#fafafa]">
              <div className="flex flex-col gap-3">
                <MenuItemRowSkeleton />
                <MenuItemRowSkeleton />
                <MenuItemRowSkeleton />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuManagementSkeleton;
