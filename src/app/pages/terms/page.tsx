"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function TermsOfServicePage() {
  return (
    <StaticPageWrapper 
      title="Terms of Service" 
      subtitle="Last updated: May 2026"
    >
      <div className="space-y-10 text-gray-700">

        {/* Intro */}
        <div>
          <p className="text-lg leading-relaxed">
            These Terms of Service ("Terms") govern your use of Plater ("we", "our", "us").
            By accessing or using Plater, you agree to these Terms.
          </p>

          <p className="mt-3 text-gray-600">
            If you do not agree, please do not use the platform.
          </p>
        </div>

        {/* Acceptance */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">1. Use of the Platform</h2>
          <p>
            Plater provides a digital platform for restaurants to manage orders and for
            customers to browse menus, place orders, and make payments.
          </p>

          <p className="mt-3">
            You agree to use the platform only for lawful purposes and not to misuse,
            disrupt, or attempt to gain unauthorized access to the system.
          </p>
        </div>

        {/* Accounts */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">2. Accounts & Responsibility</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account
            information and for all activity under your account.
          </p>

          <p className="mt-3">
            Plater is not responsible for losses resulting from unauthorized use of your account.
          </p>
        </div>

        {/* Orders */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">3. Orders & Payments</h2>
          <p>
            Plater acts as a technology platform connecting customers and restaurants.
            All orders are fulfilled by the respective restaurant.
          </p>

          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>Prices, availability, and preparation times are determined by the restaurant</li>
            <li>Payments are processed via third-party providers</li>
            <li>Plater does not guarantee order accuracy or preparation time</li>
          </ul>
        </div>

        {/* Refunds */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">4. Refunds & Cancellations</h2>
          <p>
            Refunds and cancellations are subject to the restaurant’s policies.
            Plater may assist in resolving disputes but is not obligated to provide refunds.
          </p>
        </div>

        {/* Liability */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">5. Limitation of Liability</h2>
          <p>
            Plater is provided "as is" without warranties of any kind.
          </p>

          <p className="mt-3">
            We are not liable for:
          </p>

          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li>Incorrect orders or delays by restaurants</li>
            <li>Service interruptions or technical issues</li>
            <li>Indirect or consequential damages</li>
          </ul>
        </div>

        {/* Termination */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">6. Termination</h2>
          <p>
            We reserve the right to suspend or terminate access to the platform
            at any time if these Terms are violated.
          </p>
        </div>

        {/* Changes */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">7. Changes to Terms</h2>
          <p>
            We may update these Terms as the platform evolves. Continued use of Plater
            after changes means you accept the updated Terms.
          </p>
        </div>

        {/* Governing law */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">8. Governing Law</h2>
          <p>
            These Terms are governed by the laws of India.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">9. Contact Us</h2>
          <p>
            For any questions regarding these Terms:
          </p>

          <p className="mt-2 font-medium">
            support@plater.live
          </p>
        </div>

      </div>
    </StaticPageWrapper>
  );
}