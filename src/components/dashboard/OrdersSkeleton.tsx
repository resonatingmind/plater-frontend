"use client";

import React from "react";

const Shimmer = ({ className }: { className: string }) => (
  <div className={`skeleton-shimmer rounded-md ${className}`} />
);

const OrderCardSkeleton = () => (
  <div className="bg-white border border-[#f1f3f5] rounded-2xl p-4 mb-4 shadow-sm">
    <div className="flex justify-between mb-4">
      <div className="space-y-2 flex-1">
        <Shimmer className="w-16 h-5 rounded" />
        <Shimmer className="w-24 h-3 rounded" />
      </div>
      <Shimmer className="w-20 h-6 rounded-full" />
    </div>
    <div className="space-y-2 mb-4">
      <Shimmer className="w-full h-4 rounded" />
      <Shimmer className="w-2/3 h-4 rounded" />
    </div>
    <div className="flex justify-between items-center pt-3 border-t border-[#f1f3f5]">
      <Shimmer className="w-16 h-3 rounded" />
      <div className="flex gap-2">
        <div className="w-8 h-8 rounded-lg bg-gray-50 animate-pulse" />
        <div className="w-8 h-8 rounded-lg bg-gray-50 animate-pulse" />
      </div>
    </div>
  </div>
);

const OrdersSkeleton = () => {
  return (
    <div className="relative min-h-[calc(100vh-160px)] animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="flex-1 min-w-0">
          <Shimmer className="w-40 h-10 mb-3 rounded-xl" />
          <Shimmer className="w-64 h-5 rounded-lg" />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Shimmer className="w-full md:w-64 h-14 rounded-2xl shadow-sm" />
          <Shimmer className="w-14 h-14 rounded-2xl" />
          <Shimmer className="w-32 h-14 rounded-2xl" />
        </div>
      </div>

      {/* Kanban Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((col) => (
          <div key={col} className="flex flex-col gap-6">
            {/* Column Header */}
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gray-100 rounded-xl animate-pulse" />
                <Shimmer className="w-24 h-5 rounded-lg" />
                <div className="w-6 h-6 bg-gray-50 rounded-full animate-pulse" />
              </div>
            </div>

            {/* Column Cards */}
            <div className="flex flex-col">
              <OrderCardSkeleton />
              <OrderCardSkeleton />
              <OrderCardSkeleton />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersSkeleton;
