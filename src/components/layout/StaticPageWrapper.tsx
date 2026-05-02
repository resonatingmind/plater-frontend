"use client";

import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface StaticPageWrapperProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function StaticPageWrapper({
  title,
  subtitle,
  children,
}: StaticPageWrapperProps) {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa] selection:bg-orange-100 selection:text-orange-900">
      <Navbar />

      <main className="flex-grow pt-28 pb-24 px-6 md:px-8 relative overflow-hidden">
        {/* Subtle background gradients */}
        <div className="absolute top-0 right-0 w-full h-[500px] bg-[radial-gradient(circle_at_80%_20%,rgba(253,139,0,0.02)_0%,transparent_50%)] -z-10 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-[500px] bg-[radial-gradient(circle_at_20%_30%,rgba(212,89,10,0.03)_0%,transparent_50%)] -z-10 pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="space-y-10 md:space-y-12">
              
              {/* Header Section */}
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <button
                    onClick={() => router.back()}
                    className="group w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all duration-300 shadow-sm"
                    title="Go back"
                  >
                    <span className="material-symbols-outlined text-[20px] transition-transform group-hover:-translate-x-0.5">
                      west
                    </span>
                  </button>

                  <h1 className="text-3xl md:text-4xl font-[family-name:var(--font-manrope)] font-black tracking-tight text-black leading-tight">
                    {title}
                  </h1>
                </div>

                {subtitle && (
                  <p className="text-sm md:text-base text-gray-500 font-medium max-w-2xl leading-relaxed ml-14">
                    {subtitle}
                  </p>
                )}
              </div>

              {/* Content Card */}
              <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
                <div className="prose prose-base prose-slate max-w-none prose-headings:font-black prose-headings:tracking-tight prose-headings:text-black prose-p:text-gray-600 prose-p:leading-relaxed">
                  {children}
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}