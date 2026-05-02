"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function AboutPage() {
  return (
    <StaticPageWrapper 
      title="About Plater" 
      subtitle="We're on a mission to eliminate the chaos from Indian dining experiences."
    >
      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-black mb-4">Our Story</h2>
          <p>
            Plater was born in 2026 out of a simple frustration: waiting 20 minutes for a menu and another 15 for the bill. 
            We saw incredible restaurants struggling with staff shortages and manual errors during peak hours, 
            and we knew there was a better way.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-4">What We Do</h2>
          <p>
            We provide a seamless, QR-powered ordering and payment platform specifically designed for the Indian market. 
            No app downloads, no complex hardware—just a better way for customers to order and for owners to manage their business.
          </p>
        </section>

        <section className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
          <h2 className="text-2xl font-bold text-black mb-4">Coming Soon</h2>
          <p>
            We're currently expanding our features to include AI-driven menu optimization and deep inventory management. 
            Stay tuned!
          </p>
        </section>
      </div>
    </StaticPageWrapper>
  );
}
