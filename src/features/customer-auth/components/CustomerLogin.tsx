"use client";

import React, { useState } from 'react';
import { BaseLoginForm } from '../../auth/components/BaseLoginForm';
import { useAuthStore } from '@/store/useAuthStore';

export const CustomerLogin: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'phone') {
      setStep('otp');
    } else {
      // Mock login
      setAuth({ id: 'cust_1', phone }, 'customer');
    }
  };

  return (
    <BaseLoginForm 
      title="Welcome to DineFlow" 
      subtitle={step === 'phone' ? "Enter your phone to continue" : "Enter the OTP sent to your phone"}
      onSubmit={handleSubmit}
    >
      {step === 'phone' ? (
        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange-500 outline-none"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      ) : (
        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange-500 outline-none"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />
      )}
      <button 
        type="submit"
        className="w-full py-3 px-4 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 transition"
      >
        {step === 'phone' ? 'Get OTP' : 'Verify & Continue'}
      </button>
    </BaseLoginForm>
  );
};
