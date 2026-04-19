"use client";

import React, { useState } from "react";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";

const signupSchema = z.object({
  restaurantName: z.string().min(1, "Restaurant name is required"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(1, "Confirm password is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const brandName = "Plater";

export default function OwnerSignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    restaurantName: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleCreateAccount = async () => {
    setApiError(null);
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
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          restaurantName: formData.restaurantName,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        console.error("Non-JSON response received:", text);
        throw new Error("Server error (Invalid response format). Please check if the backend is running.");
      }
      
      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      console.log("Signup successful", data);
      router.push(`/verify-email?email=${encodeURIComponent(formData.email)}`);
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
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .fade-up-0 { animation: fadeUp 0.55s ease both; }
        .fade-up-1 { animation: fadeUp 0.55s 0.1s ease both; }
        .fade-up-2 { animation: fadeUp 0.55s 0.2s ease both; }
        .fade-up-3 { animation: fadeUp 0.55s 0.3s ease both; }
        .fade-up-4 { animation: fadeUp 0.55s 0.4s ease both; }
        .animate-shake { animation: shake 0.4s ease-in-out; }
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
      <main className="relative z-10 w-full max-w-[448px] md:max-w-[680px] flex flex-col items-center justify-center min-h-dvh py-8 px-6 gap-8">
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
            <div className="bg-white px-5 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              
              {/* Restaurant Name */}
              <div className="md:col-span-2 flex flex-col gap-2">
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

              {/* First Name */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.firstName ? "#ba1a1a" : "#7c839b" }}>
                    person
                  </span>
                  <label htmlFor="firstName" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.firstName ? "#ba1a1a" : "#7c839b" }}>
                    First Name
                  </label>
                </div>
                <input
                  id="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("firstName")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="John"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.firstName ? "2px solid #ba1a1a" : focusedField === "firstName" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                {errors.firstName && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.firstName}</span>}
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.lastName ? "#ba1a1a" : "#7c839b" }}>
                    person
                  </span>
                  <label htmlFor="lastName" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.lastName ? "#ba1a1a" : "#7c839b" }}>
                    Last Name
                  </label>
                </div>
                <input
                  id="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("lastName")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Doe"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.lastName ? "2px solid #ba1a1a" : focusedField === "lastName" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                {errors.lastName && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.lastName}</span>}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.email ? "#ba1a1a" : "#7c839b" }}>
                    mail
                  </span>
                  <label htmlFor="email" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.email ? "#ba1a1a" : "#7c839b" }}>
                    Email Address
                  </label>
                </div>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="john@example.com"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.email ? "2px solid #ba1a1a" : focusedField === "email" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                {errors.email && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.email}</span>}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.phone ? "#ba1a1a" : "#7c839b" }}>
                    call
                  </span>
                  <label htmlFor="phone" className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.phone ? "#ba1a1a" : "#7c839b" }}>
                    Phone Number
                  </label>
                </div>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("phone")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.phone ? "2px solid #ba1a1a" : focusedField === "phone" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                <span className="text-[#7c839b] text-[0.7rem] font-medium ml-1">We’ll use this for order notifications</span>
                {errors.phone && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.phone}</span>}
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
            {apiError && (
              <div className="bg-[#fff2f2] border border-[#ffcfcf] rounded-xl p-3 flex items-start gap-2 animate-shake">
                <span className="material-symbols-outlined text-[#ba1a1a] text-[1.125rem] mt-0.5">error</span>
                <span className="text-[#ba1a1a] text-[0.8rem] font-medium leading-tight">{apiError}</span>
              </div>
            )}
            <button
              onClick={handleCreateAccount}
              disabled={isLoading}
              className={`cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              {isLoading ? (
                <>
                  <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full"></span>
                  Processing...
                </>
              ) : (
                <>
                  Create Account
                  <span className="material-symbols-outlined text-[1.125rem]">
                    arrow_forward
                  </span>
                </>
              )}
            </button>

            <div className="flex flex-col gap-4">
              <p className="text-center font-[family-name:var(--font-inter)] text-[0.85rem] text-[#45464d] m-0">
                Already have an account?{" "}
                <Link
                  href="/login"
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