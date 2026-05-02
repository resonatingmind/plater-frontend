"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function RefundPolicyPage() {
  return (
    <StaticPageWrapper 
      title="Refund Policy" 
      subtitle="Last updated: May 2026"
    >
      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-black mb-4">1. Subscription Refunds</h2>
          <p>
            We offer a 14-day money-back guarantee for our Growth and Scale plans. 
            If you are not satisfied with our services within the first 14 days, 
            you can request a full refund.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-4">2. Transaction Refunds</h2>
          <p>
            Refunds for orders placed through Plater are handled directly by the restaurant. 
            Plater is a technology provider and does not hold or manage order funds. 
            Please contact the respective restaurant for order-related refunds.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-black mb-4">3. Processing Time</h2>
          <p>
            Approved refunds for subscriptions are typically processed within 5-7 working days 
            through the original payment method.
          </p>
        </section>
      </div>
    </StaticPageWrapper>
  );
}
