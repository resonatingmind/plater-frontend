"use client";

import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { motion } from "framer-motion";

interface StaticPageWrapperProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function StaticPageWrapper({ title, subtitle, children }: StaticPageWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-orange-100 selection:text-orange-900">
      <Navbar />
      <main className="flex-grow pt-40 pb-32 px-6 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-orange-50/50 to-transparent -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-gray-50/50 to-transparent -z-10 pointer-events-none" />

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-16">
              <h1 className="text-6xl md:text-7xl font-[family-name:var(--font-manrope)] font-black mb-6 tracking-tight text-black leading-none">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xl md:text-2xl text-gray-400 font-medium max-w-2xl leading-relaxed">
                  {subtitle}
                </p>
              )}
              <div className="h-1.5 w-20 bg-orange-500 mt-10 rounded-full" />
            </div>
            
            <div className="prose prose-xl prose-slate max-w-none prose-headings:font-black prose-headings:tracking-tight prose-headings:text-black">
              {children}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
