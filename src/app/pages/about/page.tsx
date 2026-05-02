"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function AboutPage() {
  return (
    <StaticPageWrapper 
      title="About Plater" 
      subtitle="We're on a mission to eliminate the chaos from Indian dining experiences."
    >
      <div className="space-y-12">
        <div>
          <h2 className="text-3xl font-black text-black mb-6">Our Story</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Plater was born in 2026 out of a simple frustration: waiting 20 minutes for a menu and another 15 for the bill. 
            We saw incredible restaurants struggling with staff shortages and manual errors during peak hours, 
            and we knew there was a better way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-orange-50/50 p-8 rounded-[2rem] border border-orange-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <span className="material-symbols-outlined text-orange-500">restaurant</span>
            </div>
            <h3 className="text-xl font-black text-black mb-3">What We Do</h3>
            <p className="text-gray-600 leading-relaxed">
              We provide a seamless, QR-powered ordering and payment platform specifically designed for the Indian market. 
              No app downloads, no complex hardware.
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <span className="material-symbols-outlined text-gray-400">rocket_launch</span>
            </div>
            <h3 className="text-xl font-black text-black mb-3">Coming Soon</h3>
            <p className="text-gray-600 leading-relaxed">
              We&apos;re currently expanding our features to include AI-driven menu optimization and deep inventory management. 
              Stay tuned!
            </p>
          </div>
        </div>
      </div>
    </StaticPageWrapper>
  );
}
