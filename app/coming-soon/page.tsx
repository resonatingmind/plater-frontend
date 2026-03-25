"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

export default function ComingSoon() {
  return (
    <main className="min-h-screen bg-[var(--surface)] flex items-center justify-center px-6 text-center relative overflow-hidden">
      
      {/* Content */}
      <div className="max-w-4xl w-full flex flex-col items-center gap-8 md:gap-10 z-10">
        
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="relative w-16 h-16 md:w-20 md:h-20">
            <Image
              src="/Circular-favicon.png"
              fill
              alt="Plater Logo"
              className="object-contain"
              priority
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center gap-5"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-glow)] border border-[var(--accent)]/20 text-[var(--accent)] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={12} className="animate-pulse" />
            <span>Under Development</span>
          </div>

          <h1 className="text-[var(--primary)] font-[var(--font-manrope)] font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.95]">
            COMING <span className="text-[var(--accent)]">—</span>{" "}
            <br className="sm:hidden" />
            SOON
          </h1>

          <p className="text-[var(--on-surface-muted)] font-[var(--font-inter)] text-base md:text-lg max-w-[460px] leading-relaxed">
            We're currently seasoning this feature to perfection. It will be served hot and fresh very soon. Stay tuned!
          </p>
        </motion.div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
          <Link
            href="/"
            className="btn-nav-primary w-full sm:w-auto min-h-[52px] px-7 py-3 flex items-center justify-center gap-3 !text-base transition-all hover:scale-[1.03] active:scale-[0.97] shadow-[0_15px_30px_-8px_var(--accent-glow)]"
          >
            <Home size={20} />
            <span>Back to Lobby</span>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="btn-ghost-lg w-full sm:w-auto min-h-[52px] px-7 py-3 flex items-center justify-center gap-3 !text-base border border-[var(--outline-ghost)] hover:border-[var(--on-surface-variant)] transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Return Previous</span>
          </button>
        </div>
      </div>

      {/* Decorative Atmosphere */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute inset-0 bg-radial-[circle_at_50%_40%] from-transparent via-transparent to-[var(--surface-high)] opacity-40" />
        <div className="absolute top-[-25%] left-[-15%] w-[70%] h-[70%] bg-[var(--accent)]/10 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-15%] w-[60%] h-[60%] bg-[var(--primary-container)]/5 rounded-full blur-[160px]" />
      </div>

      {/* Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none -z-20 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    </main>
  );
}
