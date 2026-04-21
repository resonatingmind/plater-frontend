"use client"

import { motion } from "framer-motion"
import { Settings, Lock } from "lucide-react"
import Link from "next/link"

export default function DisabledStateOverlay() {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-white/60 backdrop-blur-[12px] transition-all duration-500">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] border border-[#f1f3f5] max-w-[440px] text-center"
      >
        <div className="w-20 h-20 bg-[#f8f9fa] rounded-full flex items-center justify-center mx-auto mb-8 border border-[#f1f3f5] relative">
          <div className="absolute inset-0 bg-orange-500/5 rounded-full animate-pulse"></div>
          <Lock size={32} className="text-[#131b2e] relative z-10" />
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-500 rounded-full border-4 border-white shadow-sm"></div>
        </div>
        
        <div className="space-y-4 mb-10">
          <p className="text-[0.7rem] font-black tracking-[0.2em] text-orange-600 uppercase">
            Feature Locked
          </p>
          <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl md:text-3xl text-[#131b2e] leading-tight">
            Table Ordering is Disabled
          </h2>
          <p className="text-[0.9375rem] font-medium text-[#7c839b] leading-relaxed">
            Enable table-based ordering in your restaurant settings to start managing QR codes and active orders.
          </p>
        </div>
        
        <Link 
          href="/settings"
          className="flex items-center justify-center gap-3 px-8 py-5 bg-black text-white rounded-2xl text-[0.85rem] font-black uppercase tracking-wider hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-xl shadow-black/10 group"
        >
          <Settings size={18} className="group-hover:rotate-90 transition-transform duration-500" />
          Go to Settings
        </Link>
      </motion.div>
    </div>
  )
}
