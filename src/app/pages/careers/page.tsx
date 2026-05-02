"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function CareersPage() {
  return (
    <StaticPageWrapper 
      title="Join the Team" 
      subtitle="Help us build the operating system for the next generation of Indian hospitality."
    >
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center mb-6 border border-orange-100">
          <span className="material-symbols-outlined text-4xl text-orange-500">work</span>
        </div>
        <h2 className="text-3xl font-black text-black mb-4">New roles opening soon</h2>
        <p className="text-gray-500 max-w-sm mx-auto mb-8">
          We&apos;re not hiring just yet, but we&apos;re always looking for talented individuals who are passionate about food and tech.
        </p>
        <button className="px-8 py-3 bg-black text-white font-bold rounded-2xl hover:bg-orange-500 transition-colors">
          Notify me when roles open
        </button>
      </div>
    </StaticPageWrapper>
  );
}
