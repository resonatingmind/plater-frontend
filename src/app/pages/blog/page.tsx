"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function BlogPage() {
  return (
    <StaticPageWrapper 
      title="The Plater Blog" 
      subtitle="Insights, updates, and stories from the front lines of the restaurant industry."
    >
      <div className="py-20 text-center bg-gray-50 rounded-[3rem] border border-dashed border-gray-300">
        <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">edit_note</span>
        <h2 className="text-3xl font-black text-black mb-2">Coming Soon</h2>
        <p className="text-gray-500">We&apos;re busy writing some great content for you. Check back shortly!</p>
      </div>
    </StaticPageWrapper>
  );
}
