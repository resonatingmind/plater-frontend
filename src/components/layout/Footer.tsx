"use client";

import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            <img src="/Text-logo-cropped-transparent.png" alt="Plater" style={{ height: '32px', width: 'auto', objectFit: 'contain' }} className="mb-6" />
          </div>
          <div className="footer-tagline">
            QR-powered ordering and payments for modern Indian restaurants. No
            hardware. No chaos.
          </div>
        </div>
        <div>
          <div className="footer-col-title">Product</div>
          <div className="footer-links">
            <Link href="/#how">How it works</Link>
            <Link href="/#features">Features</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/r">Discover Restaurants</Link>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <div className="footer-links">
            <Link href="/pages/about">About</Link>
            <Link href="/pages/blog">Blog</Link>
            <Link href="/pages/careers">Careers</Link>
            <Link href="/pages/contact">Contact</Link>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Legal</div>
          <div className="footer-links">
            <Link href="/pages/privacy">Privacy policy</Link>
            <Link href="/pages/terms">Terms of service</Link>
            <Link href="/pages/refund">Refund policy</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">
          © {new Date().getFullYear()} Plater Technologies Pvt. Ltd.
        </div>
        <div className="footer-flags">
          Made in India · Payments by Razorpay
        </div>
      </div>
    </footer>
  );
}
