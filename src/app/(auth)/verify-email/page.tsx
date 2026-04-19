"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const token = searchParams.get("token");
  
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(!!token);
  const [isVerified, setIsVerified] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token]);

  const verifyEmail = async (verificationToken: string) => {
    setIsVerifying(true);
    try {
      const response = await fetch(`/api/auth/verify-email?token=${verificationToken}`);
      
      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        throw new Error("Invalid server response format");
      }

      if (!response.ok) {
        throw new Error(data.message || "Verification failed");
      }

      // Auto-login
      if (data.token) {
        localStorage.setItem("plater_token", data.token);
        localStorage.setItem("plater_user", JSON.stringify(data.user));
        if (data.restaurant) {
          localStorage.setItem("plater_restaurant", JSON.stringify(data.restaurant));
        }
      }

      setIsVerified(true);
      setMessage({ type: 'success', text: "Email verified successfully! Redirecting..." });
      
      // Short delay for user to see success message
      setTimeout(() => {
        window.location.href = "/analytics";
      }, 2000);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || "Failed to verify email. The link may be expired." });
    } finally {
      setIsVerifying(false);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0 && !canResend && !token) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (!token) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer, canResend, token]);

  const handleResend = async () => {
    if (!canResend || !email) return;

    setIsResending(true);
    setMessage(null);
    try {
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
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
        throw new Error(data.message || "Failed to resend email");
      }

      setMessage({ type: 'success', text: "Verification email resent successfully!" });
      setTimer(60);
      setCanResend(false);
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || "Failed to resend email. Please try again." });
    } finally {
      setIsResending(false);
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
      <main className="relative z-10 w-full max-w-[448px] md:max-w-[520px] flex flex-col items-center justify-center min-h-dvh py-8 px-6 gap-8">
        {/* Header */}
        <header className="fade-up-0 w-full text-center flex flex-col items-center gap-5">
          <div className="inline-flex items-center justify-center bg-white rounded-full shadow-[0px_12px_32px_rgba(25,28,29,0.06)]">
            {isVerified ? (
              <span className="material-symbols-outlined text-green-500 text-5xl p-2">verified</span>
            ) : (
              <img src="/Circular-favicon.png" alt="Plater" className="w-12 h-12" />
            )}
          </div>
          <div className="flex flex-col items-center gap-2">
            <h1 className="font-[family-name:var(--font-manrope)] font-extrabold text-[2rem] tracking-[-0.03em] text-[#000000] leading-[1.1] m-0">
              {isVerifying ? "Verifying Your Link" : isVerified ? "Email Verified!" : "Check Your Email"}
            </h1>
          </div>
          <p className="font-[family-name:var(--font-manrope)] font-semibold text-[1rem] text-[#45464d] max-w-[360px] leading-[1.6] m-0">
            {isVerifying 
              ? "We are verifying your account. Please wait a moment..." 
              : isVerified 
                ? "Your email is now verified. You can start managing your restaurant right away."
                : `A verification mail has been sent to ${email || "your email"}. Please verify to launch your restaurant.`}
          </p>
        </header>

        {/* Info Section */}
        <div className="fade-up-2 w-full flex flex-col gap-6">
          <div className="bg-[#f3f4f5] p-1 rounded-3xl">
            <div className="bg-white px-8 py-10 rounded-[calc(1.5rem_-_4px)] shadow-[0px_4px_16px_rgba(25,28,29,0.04)] flex flex-col items-center text-center gap-6">
              
              {isVerifying && (
                <div className="w-full flex justify-center py-4">
                   <div className="animate-spin w-10 h-10 border-4 border-[#131b2e]/20 border-t-[#131b2e] rounded-full"></div>
                </div>
              )}

              {message && (
                <div className={`w-full p-4 rounded-xl text-sm font-medium flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  <span className="material-symbols-outlined text-lg">
                    {message.type === 'success' ? 'check_circle' : 'error'}
                  </span>
                  {message.text}
                </div>
              )}

              {!isVerifying && <div className="w-full h-px bg-[#f3f4f5]" />}

              <div className="flex flex-col gap-4 w-full">
                {isVerified ? (
                  <Link
                    href="/login"
                    className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2 no-underline"
                    style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
                  >
                    Go to Dashboard
                    <span className="material-symbols-outlined text-[1.125rem]">arrow_forward</span>
                  </Link>
                ) : !isVerifying && (
                  <>
                    <Link
                      href="/login"
                      className="cta-btn w-full text-white font-[family-name:var(--font-manrope)] font-bold text-[1.0625rem] py-[1rem] rounded-2xl border-none cursor-pointer shadow-[0px_12px_32px_rgba(19,27,46,0.18)] flex items-center justify-center gap-2 no-underline"
                      style={{ background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)" }}
                    >
                      Back to Login
                    </Link>
                    
                    {!token && (
                      <p className="text-[#7c839b] text-[0.85rem]">
                        Didn't receive the email?{" "}
                        {canResend ? (
                          <button 
                            onClick={handleResend}
                            disabled={isResending}
                            className="text-[#131b2e] font-bold hover:underline bg-transparent border-none p-0 cursor-pointer disabled:opacity-50"
                          >
                            {isResending ? "Sending..." : "Resend"}
                          </button>
                        ) : (
                          <span className="text-[#7c839b] font-medium">Resend in {timer}s</span>
                        )}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
