"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function TermsOfServicePage() {
  return (
    <StaticPageWrapper 
      title="Terms of Service" 
      subtitle="Last updated: May 2026"
    >
      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-black mb-4">1. Acceptance of Terms</h2>
          <p>
            By accessing or using Plater, you agree to be bound by these Terms of Service. 
            If you do not agree to these terms, please do not use our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-4">2. Use of Services</h2>
          <p>
            You agree to use our services only for lawful purposes and in accordance with 
            these terms. You are responsible for maintaining the confidentiality of your 
            account information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-4">3. Limitation of Liability</h2>
          <p>
            Plater shall not be liable for any indirect, incidental, or consequential damages 
            arising out of or in connection with the use of our services.
          </p>
        </section>
      </div>
    </StaticPageWrapper>
  );
}
