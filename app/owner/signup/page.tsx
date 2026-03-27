"use client";

import React, { useState } from "react";
import { z } from "zod";
import Link from "next/link";

const signupSchema = z.object({
  restaurantName: z.string().min(1, "Restaurant name is required"),
  ownerName: z.string().min(1, "Owner name is required"),
  identifier: z.string().min(1, "Phone or email is required").refine((val) => {
    // Basic email or phone validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
    return emailRegex.test(val) || phoneRegex.test(val);
  }, "Enter a valid email or phone number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Confirm password is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const brandName = "Plater";

export default function OwnerSignupPage() {
  const [formData, setFormData] = useState({
    restaurantName: "",
    ownerName: "",
    identifier: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleCreateAccount = () => {
    const result = signupSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const formattedErrors: Record<string, string> = {};
      Object.keys(fieldErrors).forEach((key) => {
        formattedErrors[key] = fieldErrors[key as keyof typeof fieldErrors]?.[0] || "";
      });
      setErrors(formattedErrors);
      return;
    }
    setErrors({});
    console.log("Signup successful, creating account...");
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
      <main className="relative z-10 w-full max-w-[448px] flex flex-col items-center justify-center min-h-dvh py-8 px-6 gap-8">
        {/* Header */}
        <header className="fade-up-0 w-full text-center flex flex-col items-center gap-5">
          <div className="inline-flex items-center justify-center bg-white rounded-full shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
            <img src="/Circular-favicon.png" alt="Plater" className="w-12 h-12" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[2rem] tracking-[-0.03em] text-[#000000] leading-[1.1] m-0">
              Transform Your Dining
            </h1>
          </div>
          <p className="font-[family-name:var(--font-manrope)] font-semibold text-[0.9375rem] text-[#45464d] max-w-[320px] leading-[1.5] m-0">
            Join Plater today and create a premium experience for your guests.
          </p>
        </header>

        {/* Form Section */}
        <div className="fade-up-2 w-full flex flex-col gap-6">
          <div className="bg-[#f3f4f5] p-1 rounded-3xl">
            <div className="bg-white px-5 py-5 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-5">
              
              {/* Restaurant Name */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.restaurantName ? "#ba1a1a" : "#7c839b" }}>
                    storefront
                  </span>
                  <label htmlFor="restaurantName" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.restaurantName ? "#ba1a1a" : "#7c839b" }}>
                    Restaurant Name
                  </label>
                </div>
                <input
                  id="restaurantName"
                  type="text"
                  value={formData.restaurantName}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("restaurantName")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="e.g. The Grand Bistro"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.restaurantName ? "2px solid #ba1a1a" : focusedField === "restaurantName" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                {errors.restaurantName && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.restaurantName}</span>}
              </div>

              {/* Owner Name */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.ownerName ? "#ba1a1a" : "#7c839b" }}>
                    person
                  </span>
                  <label htmlFor="ownerName" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.ownerName ? "#ba1a1a" : "#7c839b" }}>
                    Owner Name
                  </label>
                </div>
                <input
                  id="ownerName"
                  type="text"
                  value={formData.ownerName}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("ownerName")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your full name"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.ownerName ? "2px solid #ba1a1a" : focusedField === "ownerName" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                {errors.ownerName && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.ownerName}</span>}
              </div>

              {/* Identifier (Phone or Email) */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.identifier ? "#ba1a1a" : "#7c839b" }}>
                    contact_mail
                  </span>
                  <label htmlFor="identifier" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.identifier ? "#ba1a1a" : "#7c839b" }}>
                    Phone or Email
                  </label>
                </div>
                <input
                  id="identifier"
                  type="text"
                  value={formData.identifier}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("identifier")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="name@email.com or +91..."
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.identifier ? "2px solid #ba1a1a" : focusedField === "identifier" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                {errors.identifier && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.identifier}</span>}
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.password ? "#ba1a1a" : "#7c839b" }}>
                    lock
                  </span>
                  <label htmlFor="password" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.password ? "#ba1a1a" : "#7c839b" }}>
                    Password
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 pr-12 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                    style={{ border: errors.password ? "2px solid #ba1a1a" : focusedField === "password" ? "2px solid #131b2e" : "2px solid transparent" }}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7c839b] hover:text-[#131b2e] transition-colors">
                    <span className="material-symbols-outlined text-[1.25rem]">{showPassword ? "visibility_off" : "visibility"}</span>
                  </button>
                </div>
                {errors.password && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.password}</span>}
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.confirmPassword ? "#ba1a1a" : "#7c839b" }}>
                    lock_reset
                  </span>
                  <label htmlFor="confirmPassword" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.confirmPassword ? "#ba1a1a" : "#7c839b" }}>
                    Confirm Password
                  </label>
                </div>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("confirmPassword")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 pr-12 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                    style={{ border: errors.confirmPassword ? "2px solid #ba1a1a" : focusedField === "confirmPassword" ? "2px solid #131b2e" : "2px solid transparent" }}
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7c839b] hover:text-[#131b2e] transition-colors">
                    <span className="material-symbols-outlined text-[1.25rem]">{showConfirmPassword ? "visibility_off" : "visibility"}</span>
                  </button>
                </div>
                {errors.confirmPassword && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.confirmPassword}</span>}
              </div>

            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col gap-4">
            <button
              onClick={handleCreateAccount}
              className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              Create Account
              <span className="material-symbols-outlined text-[1.125rem]">
                arrow_forward
              </span>
            </button>

            <div className="flex flex-col gap-4">
              <p className="text-center font-[family-name:var(--font-inter)] text-[0.85rem] text-[#45464d] m-0">
                Already have an account?{" "}
                <Link
                  href="/owner/login"
                  className="font-bold text-[#131b2e] hover:underline"
                >
                  Login
                </Link>
              </p>

              <p className="text-center font-[family-name:var(--font-inter)] text-[0.625rem] text-[#76777d] px-8 leading-[1.5] m-0">
                By creating an account, you agree to Plater's business terms, 
                data processing agreements, and privacy policy.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
