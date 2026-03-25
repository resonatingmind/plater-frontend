"use client";

import React, { useState } from "react";
import { z } from "zod";

const COLORS = {
  surface: "#f8f9fa",
  surfaceLow: "#f3f4f5",
  surfaceLowest: "#ffffff",
  onSurface: "#191c1d",
  onSurfaceVariant: "#45464d",
  onPrimaryContainer: "#7c839b",
  outline: "#76777d",
  outlineVariant: "#c6c6cd",
  secondaryFixed: "#ffdcc3",
  onSecondaryFixed: "#2f1500",
  secondary: "#904d00",
  primary: "#000000",
  primaryContainer: "#131b2e",
  error: "#ba1a1a",
};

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
const tableNumber = 10;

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
    // Proceed to next step
  };

  return (
    <div
      style={{
        background: COLORS.surface,
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
        color: COLORS.onSurface,
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Material Symbols */}
      <style>{`
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          font-size: 24px;
          line-height: 1;
          display: inline-block;
          vertical-align: middle;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up-0 { animation: fadeUp 0.55s ease both; }
        .fade-up-1 { animation: fadeUp 0.55s 0.1s ease both; }
        .fade-up-2 { animation: fadeUp 0.55s 0.2s ease both; }
        .fade-up-3 { animation: fadeUp 0.55s 0.3s ease both; }
        .fade-up-4 { animation: fadeUp 0.55s 0.4s ease both; }
        .cta-btn {
          active-transform: scale(0.98);
          transition: opacity 0.2s, transform 0.15s;
        }
        .cta-btn:active { transform: scale(0.98); }
        .cta-btn:hover { opacity: 0.92; }
      `}</style>

      {/* Atmospheric Background */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <img
          alt=""
          role="presentation"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.08,
            filter: "saturate(0.4)",
          }}
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, #f8f9fa 0%, rgba(248,249,250,0.5) 40%, rgba(248,249,250,0.6) 60%, #f8f9fa 100%)",
          }}
        />
      </div>

      {/* Main Content */}
      <main
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "448px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100dvh",
          padding: "2rem 1.5rem",
          gap: "2.5rem",
        }}
      >
        {/* Header */}
        <header
          className="fade-up-0"
          style={{
            width: "100%",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.25rem",
          }}
        >
          {/* Icon Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: COLORS.surfaceLowest,
              borderRadius: "9999px",
              boxShadow: "0px 12px 32px rgba(25,28,29,0.06)",
            }}
          >
            <img src='/Circular-favicon.png' alt="Plater" style={{ width: "48px", height: "48px" }} />
          </div>

          {/* Brand + Table Badge */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            <h1
              style={{
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                fontWeight: 800,
                fontSize: "2.25rem",
                letterSpacing: "-0.03em",
                color: COLORS.primary,
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              {restaurantName}
            </h1>
          </div>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontWeight: 600,
              fontSize: "1rem",
              color: COLORS.onSurfaceVariant,
              maxWidth: "280px",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Welcome! Start your order and enjoy your meal.
          </p>
        </header>

        {/* Form Section */}
        <div
          className="fade-up-2"
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "1.75rem",
          }}
        >
          {/* Identity Bento Card */}
          <div
            style={{
              background: COLORS.surfaceLow,
              padding: "4px",
              borderRadius: "1.5rem",
            }}
          >
            <div
              style={{
                background: COLORS.surfaceLowest,
                padding: "1.25rem",
                borderRadius: "calc(1.5rem - 4px)",
                boxShadow: "0px 4px 16px rgba(25,28,29,0.04)",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              {/* Name Field */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <span
                    className="material-symbols-outlined"
                    style={{ color: errors.name ? COLORS.error : COLORS.onPrimaryContainer, fontSize: "1.125rem" }}
                  >
                    person
                  </span>
                  <label
                    htmlFor="name"
                    style={{
                      fontFamily: "var(--font-inter), Inter, sans-serif",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: errors.name ? COLORS.error : COLORS.onPrimaryContainer,
                    }}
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
                  style={{
                    width: "100%",
                    background: COLORS.surfaceLow,
                    border: errors.name 
                      ? `2px solid ${COLORS.error}`
                      : focusedField === "name" ? `2px solid ${COLORS.primaryContainer}` : "2px solid transparent",
                    borderRadius: "0.75rem",
                    padding: "0.75rem 1rem",
                    fontSize: "0.9375rem",
                    color: COLORS.onSurface,
                    outline: "none",
                    transition: "border-color 0.2s",
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    boxSizing: "border-box",
                  }}
                />
                {errors.name && (
                  <span style={{ color: COLORS.error, fontSize: "0.7rem", fontWeight: 500, marginLeft: "0.25rem" }}>
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Phone Field */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <span
                    className="material-symbols-outlined"
                    style={{ color: errors.phone ? COLORS.error : COLORS.onPrimaryContainer, fontSize: "1.125rem" }}
                  >
                    call
                  </span>
                  <label
                    htmlFor="phone"
                    style={{
                      fontFamily: "var(--font-inter), Inter, sans-serif",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: errors.phone ? COLORS.error : COLORS.onPrimaryContainer,
                    }}
                  >
                    Phone Number <span style={{ opacity: 0.5, fontWeight: 500, marginLeft: '0.25rem' }}>(Optional)</span>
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
                  style={{
                    width: "100%",
                    background: COLORS.surfaceLow,
                    border: errors.phone 
                      ? `2px solid ${COLORS.error}` 
                      : focusedField === "phone" ? `2px solid ${COLORS.primaryContainer}` : "2px solid transparent",
                    borderRadius: "0.75rem",
                    padding: "0.75rem 1rem",
                    fontSize: "0.9375rem",
                    color: COLORS.onSurface,
                    outline: "none",
                    transition: "border-color 0.2s",
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    boxSizing: "border-box",
                  }}
                />
                {errors.phone && (
                  <span style={{ color: COLORS.error, fontSize: "0.7rem", fontWeight: 500, marginLeft: "0.25rem" }}>
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Primary CTA */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <button
              onClick={handleStartOrdering}
              className="cta-btn"
              style={{
                width: "100%",
                background: "linear-gradient(135deg, #000000 0%, #131b2e 100%)",
                color: "#ffffff",
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                fontWeight: 700,
                fontSize: "1.0625rem",
                padding: "1.125rem",
                borderRadius: "1rem",
                border: "none",
                cursor: "pointer",
                boxShadow: "0px 12px 32px rgba(19,27,46,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              Start Ordering
              <span className="material-symbols-outlined" style={{ fontSize: "1.125rem" }}>
                arrow_forward
              </span>
            </button>

            <p
              style={{
                textAlign: "center",
                fontFamily: "var(--font-inter), Inter, sans-serif",
                fontSize: "0.625rem",
                color: COLORS.outline,
                padding: "0 2rem",
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              By continuing, you agree to our digital dining terms and privacy practices.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}