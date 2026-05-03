"use client";

import React, { useState, Suspense, useEffect } from "react";
import { z } from "zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { authService } from "@/services/auth.service";

const resetPasswordSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "Confirm password is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const logoutExistingUser = async () => {
      try {
        // 1. Clear local store
        useAuthStore.getState().logout();
        
        // 2. Clear local storage
        localStorage.removeItem("plater_token");
        localStorage.removeItem("plater_user");
        localStorage.removeItem("plater_restaurant");
        
        // 3. Inform backend (silent fail if already logged out)
        await authService.logout();
      } catch (err) {
        console.warn("[ResetPassword] Logout of existing session failed:", err);
      }
    };

    logoutExistingUser();
  }, []);

  const handleResetPassword = async () => {
    if (!token) {
      setApiError("Invalid or missing reset token.");
      return;
    }

    setApiError(null);
    const result = resetPasswordSchema.safeParse({ password, confirmPassword });
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        password: fieldErrors.password?.[0],
        confirmPassword: fieldErrors.confirmPassword?.[0],
      });
      return;
    }
    setErrors({});
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });

      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        throw new Error("Invalid server response");
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to reset password");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setApiError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!token && !isSuccess) {
    return (
      <div className="text-center flex flex-col gap-6">
        <p className="text-red-600 font-bold">Invalid or expired reset link.</p>
        <Link href="/forgot-password" title="Request new link" className="text-[#131b2e] font-bold hover:underline">
          Request a new link
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {isSuccess ? (
        <div className="fade-up-2 w-full flex flex-col items-center gap-8">
          <div className="bg-green-50 p-6 rounded-full">
            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg border border-green-100">
              <span className="material-symbols-outlined text-[2.5rem] text-green-500">
                check_circle
              </span>
            </div>
          </div>
          <p className="text-center font-semibold text-[#45464d]">Your password has been reset successfully.</p>
          <Link
            href="/login"
            className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer text-center no-underline"
            style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
          >
            Go to Login
          </Link>
        </div>
      ) : (
        <div className="fade-up-2 w-full flex flex-col gap-8">
          <div className="bg-[#f3f4f5] p-1 rounded-3xl">
            <div className="bg-white px-5 py-6 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col gap-5">
              
              {apiError && (
                <div className="bg-red-50 border border-red-100 text-[#ba1a1a] text-sm font-medium p-4 rounded-xl flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">error</span>
                  {apiError}
                </div>
              )}

              {/* Password Field */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.password ? "#ba1a1a" : "#7c839b" }}>lock</span>
                  <label className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.password ? "#ba1a1a" : "#7c839b" }}>New Password</label>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="••••••••"
                    className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 pr-12 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                    style={{ border: errors.password ? "2px solid #ba1a1a" : focusedField === "password" ? "2px solid #131b2e" : "2px solid transparent" }}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7c839b]">
                    <span className="material-symbols-outlined text-[1.25rem]">{showPassword ? "visibility_off" : "visibility"}</span>
                  </button>
                </div>
                {errors.password && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.password}</span>}
              </div>

              {/* Confirm Password Field */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[1.125rem]" style={{ color: errors.confirmPassword ? "#ba1a1a" : "#7c839b" }}>lock_reset</span>
                  <label className="font-[family-name:var(--font-inter)] text-[0.65rem] font-bold tracking-[0.1em] uppercase" style={{ color: errors.confirmPassword ? "#ba1a1a" : "#7c839b" }}>Confirm Password</label>
                </div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onFocus={() => setFocusedField("confirmPassword")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  className="w-full bg-[#f3f4f5] rounded-xl px-4 py-3 text-[0.9375rem] text-[#191c1d] outline-none transition-[border-color] duration-200"
                  style={{ border: errors.confirmPassword ? "2px solid #ba1a1a" : focusedField === "confirmPassword" ? "2px solid #131b2e" : "2px solid transparent" }}
                />
                {errors.confirmPassword && <span className="text-[#ba1a1a] text-[0.7rem] font-medium ml-1">{errors.confirmPassword}</span>}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <button
              onClick={handleResetPassword}
              disabled={isLoading}
              className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1.125rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2 disabled:opacity-70"
              style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Reset Password <span className="material-symbols-outlined text-[1.125rem]">key</span></>
              )}
            </button>
            <Link href="/login" title="Back to Login" className="text-center font-bold text-[#131b2e] hover:underline no-underline text-[0.875rem]">Back to Login</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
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
            background: "linear-gradient(180deg, #f8f9fa 0%, rgba(248,249,250,0.5) 40%, rgba(248,249,250,0.6) 60%, #f8f9fa 100%)",
          }}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-[448px] flex flex-col items-center justify-center min-h-dvh py-8 px-6 gap-10">
        <header className="fade-up-0 w-full text-center flex flex-col items-center gap-5">
          <div className="inline-flex items-center justify-center bg-white rounded-full shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
            <img src="/Circular-favicon.png" alt="Plater" className="w-12 h-12" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[2.25rem] tracking-[-0.03em] text-[#000000] leading-[1.1] m-0">Reset Password</h1>
          </div>
          <p className="font-[family-name:var(--font-manrope)] font-semibold text-[1rem] text-[#45464d] max-w-[320px] leading-[1.5] m-0">
            Set a new password for your account to regain access.
          </p>
        </header>

        <Suspense fallback={<div className="animate-spin w-8 h-8 border-4 border-black/20 border-t-black rounded-full"></div>}>
          <ResetPasswordForm />
        </Suspense>
      </main>
    </div>
  );
}
