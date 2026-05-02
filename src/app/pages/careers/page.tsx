"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function CareersPage() {
  return (
    <StaticPageWrapper 
      title="Join the Team" 
      subtitle="Help us build the operating system for the next generation of Indian hospitality."
    >
      <div className="py-20 text-center bg-gray-50 rounded-[3rem] border border-dashed border-gray-300">
        <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">work</span>
        <h2 className="text-3xl font-black text-black mb-2">Coming Soon</h2>
        <p className="text-gray-500">We&apos;re not hiring just yet, but we will be soon. Follow us for updates!</p>
      </div>
    </StaticPageWrapper>
  );
}
