"use client";

import React, { useState } from 'react';
import { BaseLoginForm } from '../../auth/components/BaseLoginForm';
import { useAuthStore } from '@/store/useAuthStore';

export const OwnerSignup: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup logic
    setAuth({ id: 'owner_1', ...formData }, 'owner');
  };

  return (
    <BaseLoginForm 
      title="Create Owner Account" 
      subtitle="Start managing your restaurant with DineFlow"
      onSubmit={handleSubmit}
    >
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-slate-800 outline-none"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-slate-800 outline-none"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-slate-800 outline-none"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-slate-800 outline-none"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />
      </div>
      <button 
        type="submit"
        className="w-full py-3 px-4 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition shadow-lg mt-6"
      >
        Sign Up
      </button>
    </BaseLoginForm>
  );
};
