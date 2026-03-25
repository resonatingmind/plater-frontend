"use client";

import React, { useState } from "react";
import { z } from "zod";

const customerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || val.length === 0 || val.length >= 10, "Phone number must be at least 10 digits")
    .refine((val) => !val || val.length === 0 || val.length <= 15, "Phone number too long")
    .refine((val) => !val || val.length === 0 || /^\+?[0-9\s-]+$/.test(val), "Invalid phone number format"),
});

const restaurantName = "The Golden Spoon";

export default function CustomerEntryPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const handleStartOrdering = () => {
    const result = customerSchema.safeParse({ name, phone });
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        phone: fieldErrors.phone?.[0],
      });
      return;
    }
    setErrors({});
    console.log("Validation successful, starting order...");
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
              {restaurantName}
            </h1>
          </div>

          {/* Subtitle */}
          <p className="font-[family-name:var(--font-manrope)] font-semibold text-[1rem] text-[#45464d] max-w-[280px] leading-[1.5] m-0">
            Welcome! Start your order and enjoy your meal.
          </p>
        </header>

        {/* Form Section */}
        <div className="fade-up-2 w-full flex flex-col gap-7">
          {/* Identity Bento Card */}
          <div className="bg-[#f3f4f5] p-1 rounded-3xl">
            <div className="bg-white px-5 py-5 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-5">
              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[1.125rem]"
                    style={{ color: errors.name ? "#ba1a1a" : "#7c839b" }}
                  >
                    person
                  </span>
                  <label
                    htmlFor="name"
                    className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase"
                    style={{ color: errors.name ? "#ba1a1a" : "#7c839b" }}
                  >
                    Full Name
                  </label>
                </div>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your name"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border"
                  style={{
                    border: errors.name
                      ? "2px solid #ba1a1a"
                      : focusedField === "name"
                      ? "2px solid #131b2e"
                      : "2px solid transparent",
                  }}
                />
                {errors.name && (
                  <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Phone Field */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-[1.125rem]"
                    style={{ color: errors.phone ? "#ba1a1a" : "#7c839b" }}
                  >
                    call
                  </span>
                  <label
                    htmlFor="phone"
                    className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase"
                    style={{ color: errors.phone ? "#ba1a1a" : "#7c839b" }}
                  >
                    Phone Number{" "}
                    <span className="opacity-50 font-medium ml-1">(Optional)</span>
                  </label>
                </div>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onFocus={() => setFocusedField("phone")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="e.g. +91 9876543210"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200 font-[family-name:var(--font-inter)] box-border"
                  style={{
                    border: errors.phone
                      ? "2px solid #ba1a1a"
                      : focusedField === "phone"
                      ? "2px solid #131b2e"
                      : "2px solid transparent",
                  }}
                />
                {errors.phone && (
                  <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col gap-4">
            <button
              onClick={handleStartOrdering}
              className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              Start Ordering
              <span className="material-symbols-outlined text-[1.125rem]">
                arrow_forward
              </span>
            </button>

            <p className="text-center font-[family-name:var(--font-inter)] text-[0.625rem] text-[#76777d] px-8 leading-[1.5] m-0">
              By continuing, you agree to our digital dining terms and privacy practices.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}