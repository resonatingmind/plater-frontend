"use client";

import React from "react";

interface NavbarProps {
  restaurantName: string;
}

export const Navbar: React.FC<NavbarProps> = ({ restaurantName }) => {
  return (
    <>
      <style>{`
        .menu-navbar-inner { max-width: 448px; }
        @media (min-width: 768px) { .menu-navbar-inner { max-width: 640px; } }
        @media (min-width: 1024px) { .menu-navbar-inner { max-width: 720px; } }
        @media (min-width: 1280px) { .menu-navbar-inner { max-width: 800px; } }
      `}</style>
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(248,249,250,0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div
          className="menu-navbar-inner"
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 1rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "9999px",
                background: "#ffffff",
                boxShadow: "0px 4px 12px rgba(25,28,29,0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src="/Circular-favicon.png" alt="Plater" style={{ width: 28, height: 28 }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontWeight: 800,
                  fontSize: "0.9375rem",
                  color: "#191c1d",
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}
              >
                {restaurantName}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-inter), Inter, sans-serif",
                  fontWeight: 400,
                  fontSize: "0.6rem",
                  color: "#7c839b",
                  fontStyle: "italic",
                }}
              >
                powered by Plater
              </span>
            </div>
          </div>

          <button
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "#f3f4f5",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "#45464d",
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "1.125rem" }}>
              person
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
