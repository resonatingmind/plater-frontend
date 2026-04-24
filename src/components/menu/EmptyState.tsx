"use client";
import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface EmptyStateProps {
  title: string;
  description: string;
  icon: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  illustration?: React.ReactNode;
  showFooter?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  illustration,
  showFooter = true,
}) => {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center max-w-[440px] mx-auto w-full flex-grow">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-8"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-[var(--accent-warm)] opacity-10 blur-[40px] rounded-full scale-150" />
        
        <div className="relative w-24 h-24 bg-white rounded-[2rem] shadow-[0px_8px_32px_rgba(0,0,0,0.06)] border border-[rgba(0,0,0,0.03)] flex items-center justify-center">
          {illustration ? (
            illustration
          ) : (
            <span className="material-symbols-outlined text-4xl text-black">
              {icon}
            </span>
          )}
        </div>
        
        {/* Decorative dots */}
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-[var(--accent-warm)] rounded-full border-4 border-[var(--surface)]" />
        <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-black opacity-20 rounded-full" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h3 className="font-[family-name:var(--font-manrope)] font-black text-2xl text-black mb-3 tracking-tight">
          {title}
        </h3>
        
        <p className="text-[var(--on-surface-muted)] text-sm font-medium leading-relaxed mb-10 px-4">
          {description}
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col gap-3 w-full"
      >
        {actionLabel && (
          <button 
            onClick={onAction}
            className="w-full bg-black text-white h-14 rounded-2xl font-bold text-sm shadow-xl shadow-black/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {actionLabel}
            <span className="material-symbols-outlined text-[1.125rem]">arrow_forward</span>
          </button>
        )}
        
        {secondaryActionLabel && (
          <button 
            onClick={onSecondaryAction}
            className="w-full bg-white border border-black/5 text-black h-14 rounded-2xl font-bold text-sm shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {secondaryActionLabel}
          </button>
        )}
      </motion.div>

      {showFooter && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex flex-col items-center justify-center py-6 grayscale"
        >
           <div className="flex items-center gap-1.5 mb-1.5">
             <img src="/Circular-favicon.png" alt="Plater Logo" className="w-4 h-4" />
             <span className="text-[0.65rem] font-black tracking-[0.2em] text-black uppercase">Powered by Plater</span>
           </div>
        </motion.div>
      )}
    </div>
  );
};
