"use client";

import React from "react";

const Shimmer = ({ className }: { className: string }) => (
  <div className={`skeleton-shimmer rounded-md ${className}`} />
);

const AnalyticsSkeleton = () => {
  return (
    <div className="relative min-h-[calc(100vh-160px)] animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="flex-1 min-w-0">
          <Shimmer className="w-40 h-10 mb-3 rounded-xl" />
          <Shimmer className="w-64 h-5 rounded-lg" />
        </div>
        <Shimmer className="w-48 h-12 rounded-2xl" />
      </div>

      {/* KPI Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border border-[#f1f3f5] rounded-3xl p-6 shadow-sm">
            <Shimmer className="w-24 h-4 mb-4 rounded" />
            <Shimmer className="w-32 h-8 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Main Content Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Revenue Chart Skeleton */}
        <div className="lg:col-span-2 bg-white border border-[#f1f3f5] rounded-3xl p-8 shadow-sm h-[400px]">
          <Shimmer className="w-32 h-6 mb-8 rounded" />
          <div className="w-full h-[280px] bg-gray-50 rounded-2xl animate-pulse" />
        </div>

        {/* Top Selling Items Skeleton */}
        <div className="bg-white border border-[#f1f3f5] rounded-3xl p-8 shadow-sm">
          <Shimmer className="w-32 h-6 mb-8 rounded" />
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="space-y-2">
                  <Shimmer className="w-24 h-4 rounded" />
                  <Shimmer className="w-16 h-3 rounded" />
                </div>
                <Shimmer className="w-12 h-6 rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Skeleton */}
      <div className="bg-white border border-[#f1f3f5] rounded-3xl p-8 shadow-sm overflow-hidden">
        <Shimmer className="w-32 h-6 mb-8 rounded" />
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <Shimmer className="w-16 h-5 rounded" />
              <Shimmer className="w-24 h-5 rounded" />
              <Shimmer className="w-20 h-5 rounded" />
              <Shimmer className="w-16 h-5 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSkeleton;
