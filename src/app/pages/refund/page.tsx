"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function RefundPolicyPage() {
  return (
    <StaticPageWrapper 
      title="Refund Policy" 
      subtitle="Last updated: May 2026"
    >
      <div className="space-y-10 text-gray-700">

        {/* Intro */}
        <div>
          <p className="text-lg leading-relaxed">
            This Refund Policy explains how refunds are handled on Plater.
            Our role is to provide a technology platform connecting customers and restaurants.
          </p>
        </div>

        {/* Orders */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">1. Order Refunds</h2>

          <p>
            All food orders placed through Plater are fulfilled by the respective restaurant.
          </p>

          <p className="mt-3">
            Refunds, cancellations, or modifications are determined by the restaurant’s
            policies and discretion.
          </p>

          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Incorrect or missing items</li>
            <li>Order delays</li>
            <li>Quality concerns</li>
          </ul>

          <p className="mt-3">
            For any of the above, you should contact the restaurant directly.
          </p>
        </div>

        {/* Platform role */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">2. Platform Responsibility</h2>

          <p>
            Plater acts only as a technology provider and does not prepare food,
            manage restaurant operations, or control order fulfillment.
          </p>

          <p className="mt-3">
            As a result, Plater is not responsible for issuing refunds for orders.
            However, we may assist in resolving disputes where possible.
          </p>
        </div>

        {/* Payments */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">3. Payments</h2>

          <p>
            Payments made through Plater are processed via third-party providers
            or directly to the restaurant.
          </p>

          <p className="mt-3">
            Refund timelines (if approved) depend on the payment method and the
            restaurant’s processing time.
          </p>
        </div>

        {/* Future subscriptions (optional safe wording) */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">4. Future Services</h2>

          <p>
            If Plater introduces paid subscriptions or additional services in the future,
            separate refund terms will be clearly communicated at that time.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">5. Contact Us</h2>

          <p>
            If you need help with an issue, you can reach out to us:
          </p>

          <p className="mt-2 font-medium">
            support@plater.live
          </p>
        </div>

      </div>
    </StaticPageWrapper>
  );
}