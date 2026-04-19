"use client";

import React from "react";

interface CustomerDetailsProps {
  name: string;
  phone: string;
  onNameChange: (val: string) => void;
  onPhoneChange: (val: string) => void;
}

export const CustomerDetails: React.FC<CustomerDetailsProps> = ({ 
  name, 
  phone, 
  onNameChange, 
  onPhoneChange 
}) => {
  return (
    <div className="px-5 py-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-[1.25rem] text-[#191c1d]">person_outline</span>
        <h2 className="font-[family-name:var(--font-manrope)] font-bold text-[0.9375rem] text-[#191c1d]">
          Contact Details <span className="text-[#a1a1a1] font-normal text-[0.75rem] ml-1">(Optional)</span>
        </h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-[0.75rem] font-bold text-[#76777d] uppercase tracking-wider mb-1.5 ml-1">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="e.g. Aditya Kumar"
            className="w-full bg-white border border-[#f3f4f5] rounded-2xl p-4 text-[0.875rem] shadow-[0px_2px_8px_rgba(25,28,29,0.02)] focus:ring-1 focus:ring-black placeholder:text-[#a1a1a1] outline-none transition-all"
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-[0.75rem] font-bold text-[#76777d] uppercase tracking-wider mb-1.5 ml-1">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="e.g. +91 9876543210"
            className="w-full bg-white border border-[#f3f4f5] rounded-2xl p-4 text-[0.875rem] shadow-[0px_2px_8px_rgba(25,28,29,0.02)] focus:ring-1 focus:ring-black placeholder:text-[#a1a1a1] outline-none transition-all"
          />
          <p className="mt-2 text-[0.6875rem] text-[#76777d] leading-relaxed px-1">
            Used only if the restaurant needs to contact you regarding your order.
          </p>
        </div>
      </div>
    </div>
  );
};
