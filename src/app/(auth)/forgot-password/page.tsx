"use client";

import React, { useState } from "react";
import { z } from "zod";
import Link from "next/link";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
});

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ email?: string }>({});
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleResetRequest = async () => {
    setApiError(null);
    const result = forgotPasswordSchema.safeParse({ email });
    if (!result.success) {
      setErrors({ email: result.error.flatten().fieldErrors.email?.[0] });
      return;
    }
    setErrors({});
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        throw new Error("Invalid server response");
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to send reset link");
      }

      setIsSent(true);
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
          <div className="inline-flex items-center justify-center bg-white rounded-full shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
            <img src="/Circular-favicon.png" alt="Plater" className="w-12 h-12" />
          </div>

          <div className="flex flex-col items-center gap-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[2.25rem] tracking-[-0.03em] text-[#000000] leading-[1.1] m-0">
              Forgot Password
            </h1>
          </div>

          <p className="font-[family-name:var(--font-manrope)] font-semibold text-[1rem] text-[#45464d] max-w-[320px] leading-[1.5] m-0">
            {isSent 
              ? "Check your inbox! We've sent details to reset your access."
              : "Enter your registered email to receive a link to reset your password."}
          </p>
        </header>

        {/* Form Section */}
        {!isSent ? (
          <div className="fade-up-2 w-full flex flex-col gap-8">
            <div className="bg-[#f3f4f5] p-1 rounded-3xl">
              <div className="bg-white px-5 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-5">
                
                {apiError && (
                  <div className="bg-red-50 border border-red-100 text-[#ba1a1a] text-sm font-medium p-4 rounded-xl flex items-center gap-3">
                    <span className="material-symbols-outlined text-lg">error</span>
                    {apiError}
                  </div>
                )}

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
                    className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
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
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <button
                onClick={handleResetRequest}
                disabled={isLoading}
                className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2 disabled:opacity-70"
                style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Send Reset Link
                    <span className="material-symbols-outlined text-[1.125rem]">
                      send
                    </span>
                  </>
                )}
              </button>

              <p className="text-center font-[family-name:var(--font-inter)] text-[0.85rem] text-[#45464d] m-0">
                Remember your password?{" "}
                <Link
                  href="/login"
                  className="font-bold text-[#131b2e] hover:underline"
                >
                  Back to Login
                </Link>
              </p>
            </div>
          </div>
        ) : (
          <div className="fade-up-2 w-full flex flex-col items-center gap-8">
            <div className="bg-[#f3f4f5] p-6 rounded-full">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-[2.5rem] text-[#131b2e]">
                  mark_email_read
                </span>
              </div>
            </div>
            
            <Link
              href="/login"
              className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer text-center"
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              Return to Login
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
