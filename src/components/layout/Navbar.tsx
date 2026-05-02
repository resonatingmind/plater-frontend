"use client";

import React from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";

export function Navbar() {
  const { isAuthenticated, role } = useAuthStore();
  const isOwner = isAuthenticated && (role === 'OWNER' || role === 'owner');

  return (
    <nav>
      <Link href="/" className="nav-logo">
        <img src="/Text-logo-cropped-transparent.png" alt="Plater" style={{ height: '28px', width: 'auto', objectFit: 'contain' }} />
      </Link>
      <ul className="nav-links">
        <li>
          <Link href="/#how">How it works</Link>
        </li>
        <li>
          <Link href="/#features">Features</Link>
        </li>
        <li>
          <Link href="/#faq">FAQ</Link>
        </li>
        <li>
          <Link href="/pages/contact">Contact</Link>
        </li>
      </ul>
      <div className="nav-cta">
        {isOwner ? (
          <Link href="/analytics" className="btn-nav-primary">
            Go to dashboard
          </Link>
        ) : (
          <>
            <Link href="/login" className="btn-nav-ghost">
              Sign in
            </Link>
            <Link href="/auth/signup" className="btn-nav-primary">
              Get started free →
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
