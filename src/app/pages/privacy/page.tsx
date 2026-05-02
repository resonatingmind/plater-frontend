"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function PrivacyPolicyPage() {
  return (
    <StaticPageWrapper 
      title="Privacy Policy" 
      subtitle="Last updated: May 2026"
    >
      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-black mb-4">1. Information We Collect</h2>
          <p>
            We collect information that you provide directly to us when you create an account, 
            use our services, or communicate with us. This may include your name, email address, 
            phone number, and restaurant details.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-4">2. How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services, 
            to process transactions, and to communicate with you about updates and promotions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-4">3. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your information from 
            unauthorized access, disclosure, or alteration. We use Supabase and Razorpay for 
            secure data storage and payment processing.
          </p>
        </section>
      </div>
    </StaticPageWrapper>
  );
}
