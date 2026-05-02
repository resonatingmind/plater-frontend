"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function BlogPage() {
  return (
    <StaticPageWrapper 
      title="The Plater Blog" 
      subtitle="Insights, updates, and stories from the front lines of the restaurant industry."
    >
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center mb-6 border border-orange-100">
          <span className="material-symbols-outlined text-4xl text-orange-500">edit_note</span>
        </div>
        <h2 className="text-3xl font-black text-black mb-4">Writing in progress...</h2>
        <p className="text-gray-500 max-w-sm mx-auto mb-8">
          We&apos;re currently documenting our journey and gathering insights to help you run a better restaurant.
        </p>
        <div className="flex gap-4">
          <div className="h-1.5 w-8 bg-orange-500 rounded-full" />
          <div className="h-1.5 w-8 bg-orange-200 rounded-full" />
          <div className="h-1.5 w-8 bg-orange-100 rounded-full" />
        </div>
      </div>
    </StaticPageWrapper>
  );
}
