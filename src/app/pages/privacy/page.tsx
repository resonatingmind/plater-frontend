"use client";

import React from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";

export default function PrivacyPolicyPage() {
  return (
    <StaticPageWrapper 
      title="Privacy Policy" 
      subtitle="Last updated: May 2026"
    >
      <div className="space-y-10 text-gray-700">

        {/* Intro */}
        <div>
          <p className="text-lg leading-relaxed">
            Plater ("we", "our", "us") is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, and safeguard your
            information when you use our platform.
          </p>
        </div>

        {/* Info we collect */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">1. Information We Collect</h2>

          <p className="mb-3">
            We collect information to provide and improve our services. This includes:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Account Information:</strong> Name, phone number, email address,
              and restaurant details when you sign up.
            </li>
            <li>
              <strong>Order Data:</strong> Items ordered, preferences, order history,
              and table/session details.
            </li>
            <li>
              <strong>Payment Information:</strong> Payment status and transaction details.
              (We do not store full payment credentials.)
            </li>
            <li>
              <strong>Device & Usage Data:</strong> IP address, browser type, and interactions
              with the platform.
            </li>
          </ul>
        </div>

        {/* How we use */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">2. How We Use Your Information</h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>To operate and maintain the platform</li>
            <li>To process orders and payments</li>
            <li>To improve performance and user experience</li>
            <li>To communicate important updates</li>
            <li>To prevent fraud and misuse</li>
          </ul>
        </div>

        {/* Sharing */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">3. How We Share Information</h2>

          <p className="mb-3">
            We do not sell your personal data. We only share information in the following cases:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>With Restaurants:</strong> To fulfill orders placed by customers
            </li>
            <li>
              <strong>With Service Providers:</strong> Such as payment processors and
              infrastructure providers
            </li>
            <li>
              <strong>Legal Requirements:</strong> If required by law or to protect our platform
            </li>
          </ul>
        </div>

        {/* Security */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">4. Data Security</h2>

          <p>
            We use secure technologies and best practices to protect your data.
            This includes encrypted connections (HTTPS), secure authentication,
            and trusted infrastructure providers.
          </p>
        </div>

        {/* Third party */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">5. Third-Party Services</h2>

          <p className="mb-3">
            We rely on third-party services to operate our platform:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Supabase (database and authentication)</li>
            <li>Razorpay (payment processing)</li>
            <li>AWS (file storage and infrastructure)</li>
          </ul>

          <p className="mt-3">
            These providers have their own privacy policies governing how they handle data.
          </p>
        </div>

        {/* retention */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">6. Data Retention</h2>

          <p>
            We retain your information only as long as necessary to provide our services
            and comply with legal obligations.
          </p>
        </div>

        {/* rights */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">7. Your Rights</h2>

          <p className="mb-3">
            You may:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Request access to your data</li>
            <li>Request correction or deletion</li>
            <li>Opt out of non-essential communications</li>
          </ul>
        </div>

        {/* updates */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">8. Updates to This Policy</h2>

          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated date.
          </p>
        </div>

        {/* contact */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">9. Contact Us</h2>

          <p>
            If you have any questions about this Privacy Policy, you can contact us at:
          </p>

          <p className="mt-2 font-medium">
            support@plater.live
          </p>
        </div>

      </div>
    </StaticPageWrapper>
  );
}