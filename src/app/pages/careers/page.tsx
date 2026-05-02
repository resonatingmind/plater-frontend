"use client";

import React, { useState, useRef } from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import apiClient from "@/services/apiClient";
import { toast } from "react-hot-toast";

const careersSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  role_interest: z.string().min(2, "Please specify a role of interest"),
});

type CareersFormData = z.infer<typeof careersSchema>;

export default function CareersPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CareersFormData>({
    resolver: zodResolver(careersSchema),
  });

  const onSubmit = async (data: CareersFormData) => {
    setIsSubmitting(true);
    try {
      await apiClient.post("/careers", data);

      toast.success("Interest recorded successfully!");
      setIsSubmitted(true);
      reset();
    } catch (error: any) {
      console.error("Careers submission error:", error);
      toast.error(error.response?.data?.message || "Failed to record interest. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <StaticPageWrapper 
      title="Join the Team" 
      subtitle="Help us build the operating system for the next generation of Indian hospitality."
    >
      <div className="max-w-2xl mx-auto">
        {!isSubmitted ? (
          <div className="bg-gray-50 p-8 md:p-12 rounded-[2.5rem] border border-gray-100">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-gray-100">
                <span className="material-symbols-outlined text-3xl text-orange-500">work</span>
              </div>
              <h2 className="text-2xl font-black text-black mb-2">New roles opening soon</h2>
              <p className="text-gray-500">
                We&apos;re not hiring just yet, but leave your details and we&apos;ll notify you when roles open.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-black mb-1">Name</label>
                  <input 
                    type="text" 
                    {...register("name")}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500`} 
                    placeholder="Your Name" 
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-black mb-1">Email</label>
                  <input 
                    type="email" 
                    {...register("email")}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500`} 
                    placeholder="you@example.com" 
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-black mb-1">Role Interest</label>
                <select 
                  {...register("role_interest")}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.role_interest ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 bg-white`}
                >
                  <option value="">Select a role</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Product">Product</option>
                  <option value="Design">Design</option>
                  <option value="Sales">Sales</option>
                  <option value="Operations">Operations</option>
                  <option value="Other">Other</option>
                </select>
                {errors.role_interest && <p className="text-red-500 text-xs mt-1">{errors.role_interest.message}</p>}
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-orange-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin material-symbols-outlined">sync</span>
                    Recording...
                  </>
                ) : (
                  "Notify me when roles open"
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-gray-50 p-12 rounded-[2.5rem] border border-gray-100 text-center">
            <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-6 mx-auto border border-green-100">
              <span className="material-symbols-outlined text-4xl text-green-500">check_circle</span>
            </div>
            <h2 className="text-3xl font-black text-black mb-4">You&apos;re on the list!</h2>
            <p className="text-gray-500 mb-8">
              Thanks for your interest in Plater. We&apos;ll reach out as soon as we have an opening that matches your profile.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="text-black font-bold hover:text-orange-500 transition-colors"
            >
              Submit another interest
            </button>
          </div>
        )}
      </div>
    </StaticPageWrapper>
  );
}

