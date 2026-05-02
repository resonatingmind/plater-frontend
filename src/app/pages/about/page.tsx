"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function AboutPage() {
  return (
    <StaticPageWrapper 
      title="About Plater" 
      subtitle="Built to simplify how restaurants run — and how people dine."
    >
      <div className="space-y-12">

        {/* Story */}
        <div>
          <h2 className="text-3xl font-black text-black mb-6">Why Plater Exists</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Walk into any busy restaurant in India and you’ll see the same pattern —
            waiters rushing between tables, orders getting mixed up, customers waiting
            too long just to place an order or pay the bill.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            The problem isn’t the people. It’s the system.
            Most restaurants still rely on manual processes in a high-speed environment.
            That leads to delays, mistakes, and lost revenue — every single day.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            Plater is built to fix that — without changing how restaurants fundamentally operate.
          </p>
        </div>

        {/* What we do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-orange-50/50 p-8 rounded-[2rem] border border-orange-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <span className="material-symbols-outlined text-orange-500">restaurant</span>
            </div>

            <h3 className="text-xl font-black text-black mb-3">What We Do</h3>
            <p className="text-gray-600 leading-relaxed">
              Plater is a QR-based restaurant operating system that lets customers
              browse menus, place orders, and pay — directly from their phones.
            </p>

            <p className="text-gray-600 leading-relaxed mt-3">
              For restaurants, it replaces manual order taking with a simple,
              real-time system that improves speed, accuracy, and table turnover —
              without requiring new hardware or apps.
            </p>
          </div>

          {/* Philosophy */}
          <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <span className="material-symbols-outlined text-gray-400">lightbulb</span>
            </div>

            <h3 className="text-xl font-black text-black mb-3">Our Approach</h3>
            <p className="text-gray-600 leading-relaxed">
              We believe restaurant software should be simple, fast, and invisible.
            </p>

            <p className="text-gray-600 leading-relaxed mt-3">
              No complex setups. No heavy systems. No training headaches.
              Just something that works from day one — even during peak hours.
            </p>
          </div>
        </div>

        {/* Vision */}
        <div>
          <h2 className="text-3xl font-black text-black mb-6">What We’re Building</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Today, Plater focuses on fixing the dine-in experience.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            Tomorrow, it will evolve into a complete operating system for restaurants —
            covering orders, payments, analytics, and customer engagement in one place.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mt-4">
            We’re just getting started.
          </p>
        </div>

      </div>
    </StaticPageWrapper>
  );
}