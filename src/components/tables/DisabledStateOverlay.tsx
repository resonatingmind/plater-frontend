"use client"

import { motion } from "framer-motion"
import { Settings, Lock } from "lucide-react"
import Link from "next/link"

export default function DisabledStateOverlay() {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-white/40 backdrop-blur-[8px] rounded-[3rem]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white p-10 rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.12)] border border-[#f1f3f5] max-w-[400px] text-center"
      >
        <div className="w-20 h-20 bg-[#f8f9fa] rounded-full flex items-center justify-center mx-auto mb-8 border border-[#f1f3f5] relative">
          <Lock size={32} className="text-[#131b2e]" />
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-orange-500 rounded-full border-4 border-white"></div>
        </div>
        
        <p className="text-[0.65rem] font-black tracking-[0.2em] text-orange-500 uppercase mb-3">
          Feature Locked
        </p>
        <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-2xl text-[#131b2e] mb-4">
          Table-based ordering is disabled
        </h2>
        <p className="text-sm font-medium text-[#7c839b] leading-relaxed mb-10">
          To use tables and QR codes, you need to enable table-based ordering in your restaurant settings.
        </p>
        
        <Link 
          href="/settings"
          className="flex items-center justify-center gap-3 px-8 py-5 bg-black text-white rounded-2xl text-[0.8rem] font-black uppercase tracking-wider hover:bg-[#131b2e] transition-all active:scale-[0.98] shadow-lg shadow-black/5"
        >
          <Settings size={18} />
          Go to Settings
        </Link>
      </motion.div>
    </div>
  )
}
