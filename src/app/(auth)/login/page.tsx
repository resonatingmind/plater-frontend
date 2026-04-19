"use client";

import React, { useState } from "react";
import { z } from "zod";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const brandName = "Plater";

export default function OwnerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleLogin = async () => {
    setApiError(null);
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
      return;
    }
    setErrors({});
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        throw new Error("Invalid server response");
      }

      if (!response.ok) {
        if (response.status === 403 && data.message === "Unverified email") {
          window.location.href = `/verify-email?email=${encodeURIComponent(email)}`;
          return;
        }
        throw new Error(data.message || "Login failed");
      }

      // Store auth state
      localStorage.setItem("plater_token", data.token);
      localStorage.setItem("plater_user", JSON.stringify(data.user));
      if (data.restaurant) {
        localStorage.setItem("plater_restaurant", JSON.stringify(data.restaurant));
      }

      // Redirect to dashboard
      window.location.href = "/analytics";
    } catch (err: any) {
      setApiError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#f8f9fa] text-[#191c1d] min-h-[100dvh] flex flex-col items-center relative overflow-y-auto font-[family-name:var(--font-inter)]">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up-0 { animation: fadeUp 0.55s ease both; }
        .fade-up-1 { animation: fadeUp 0.55s 0.1s ease both; }
        .fade-up-2 { animation: fadeUp 0.55s 0.2s ease both; }
        .fade-up-3 { animation: fadeUp 0.55s 0.3s ease both; }
        .fade-up-4 { animation: fadeUp 0.55s 0.4s ease both; }
        .cta-btn { transition: opacity 0.2s, transform 0.15s; }
        .cta-btn:active { transform: scale(0.98); }
        .cta-btn:hover { opacity: 0.92; }
      `}</style>

      {/* Atmospheric Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          alt=""
          role="presentation"
          className="w-full h-full object-cover opacity-[0.08] saturate-[0.4]"
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #f8f9fa 0%, rgba(248,249,250,0.5) 40%, rgba(248,249,250,0.6) 60%, #f8f9fa 100%)",
          }}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-[448px] flex flex-col items-center justify-center min-h-dvh py-8 px-6 gap-10">
        {/* Header */}
        <header className="fade-up-0 w-full text-center flex flex-col items-center gap-5">
          {/* Icon Badge */}
          <div className="inline-flex items-center justify-center bg-white rounded-full shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
            <img src="/Circular-favicon.png" alt="Plater" className="w-12 h-12" />
          </div>

          {/* Brand */}
          <div className="flex flex-col items-center gap-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[2.25rem] tracking-[-0.03em] text-[#000000] leading-[1.1] m-0">
              {brandName}
            </h1>
          </div>

          {/* Subtitle */}
          <p className="font-[family-name:var(--font-manrope)] font-semibold text-[1rem] text-[#45464d] max-w-[280px] leading-[1.5] m-0">
            Owner Portal. Manage your restaurant with ease.
          </p>
        </header>

        {/* Form Section */}
        <div className="fade-up-2 w-full flex flex-col gap-7">
          {/* Identity Bento Card */}
          <div className="bg-[#f3f4f5] p-1 rounded-3xl">
            <div className="bg-white px-5 py-5 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-5">
              
              {apiError && (
                <div className="bg-red-50 border border-red-100 text-[#ba1a1a] text-[0.8rem] font-medium p-4 rounded-xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-[1.125rem]">error</span>
                  {apiError}
                </div>
              )}

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[1.125rem]"
                    style={{ color: errors.email ? "#ba1a1a" : "#7c839b" }}
                  >
                    mail
                  </span>
                  <label
                    htmlFor="email"
                    className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase"
                    style={{ color: errors.email ? "#ba1a1a" : "#7c839b" }}
                  >
                    Email Address
                  </label>
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="name@restaurant.com"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border"
                  style={{
                    border: errors.email
                      ? "2px solid #ba1a1a"
                      : focusedField === "email"
                      ? "2px solid #131b2e"
                      : "2px solid transparent",
                  }}
                />
                {errors.email && (
                  <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Password Field */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[1.125rem]"
                    style={{ color: errors.password ? "#ba1a1a" : "#7c839b" }}
                  >
                    lock
                  </span>
                  <label
                    htmlFor="password"
                    className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase"
                    style={{ color: errors.password ? "#ba1a1a" : "#7c839b" }}
                  >
                    Password
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 pr-12 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border"
                    style={{
                      border: errors.password
                        ? "2px solid #ba1a1a"
                        : focusedField === "password"
                        ? "2px solid #131b2e"
                        : "2px solid transparent",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7c839b] hover:text-[#131b2e] transition-colors"
                  >
                    <span className="material-symbols-outlined text-[1.25rem]">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
                {errors.password && (
                  <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">
                    {errors.password}
                  </span>
                )}
              </div>

              {/* Forgot Password Link */}
              <div className="flex justify-end pr-1">
                <Link
                  href="/forgot-password"
                  className="text-[0.75rem] font-semibold text-[#131b2e] hover:opacity-80 transition-opacity font-[family-name:var(--font-inter)]"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col gap-4">
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2 disabled:opacity-70"
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  Log In
                  <span className="material-symbols-outlined text-[1.125rem]">
                    arrow_forward
                  </span>
                </>
              )}
            </button>

            <div className="flex flex-col gap-4">
              <p className="text-center font-[family-name:var(--font-inter)] text-[0.85rem] text-[#45464d] m-0">
                New to Plater?{" "}
                <Link
                  href="/signup"
                  className="font-bold text-[#131b2e] hover:underline"
                >
                  Create New Account
                </Link>
              </p>

              <p className="text-center font-[family-name:var(--font-inter)] text-[0.625rem] text-[#76777d] px-8 leading-[1.5] m-0">
                Only authorized restaurant owners and staff can access this portal.
                By logging in, you agree to our business terms.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
