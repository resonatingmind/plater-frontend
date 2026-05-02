"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function ContactPage() {
  return (
    <StaticPageWrapper 
      title="Contact Us" 
      subtitle="Have questions? We&apos;d love to hear from you."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold text-black mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500">mail</span>
              Email
            </h3>
            <p className="text-gray-600">hello@plater.in</p>
            <p className="text-sm text-gray-400">Response within 24 hours</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-black mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500">support_agent</span>
              Support
            </h3>
            <p className="text-gray-600">support@plater.in</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-black mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500">location_on</span>
              Office
            </h3>
            <p className="text-gray-600">
              123 Startup Hub, BKC,<br/>
              Mumbai, Maharashtra 400051
            </p>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-black mb-1">Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-sm font-bold text-black mb-1">Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-bold text-black mb-1">Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500" placeholder="How can we help?"></textarea>
            </div>
            <button type="submit" className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </StaticPageWrapper>
  );
}
