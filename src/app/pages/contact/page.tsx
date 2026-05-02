"use client";

import React, { useState } from "react";
import { StaticPageWrapper } from "@/components/layout/StaticPageWrapper";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import apiClient from "@/services/apiClient";
import { toast } from "react-hot-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      await apiClient.post("/contact", data);

      toast.success("Message sent successfully! We'll get back to you soon.");
      reset();
    } catch (error: any) {
      console.error("Contact submission error:", error);
      toast.error(
        error.response?.data?.message ||
          "Failed to send message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <StaticPageWrapper
      title="Contact Us"
      subtitle="Have questions or want to partner with us? We'd love to hear from you."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* LEFT SIDE INFO */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold text-black mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500">
                mail
              </span>
              Email
            </h3>
            <p className="text-gray-600">joinplater@gmail.com</p>
            <p className="text-sm text-gray-400">
              We usually respond within 24 hours
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500">
                support_agent
              </span>
              Support
            </h3>
            <p className="text-gray-600">
              For product help, onboarding, or issues
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-black mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-orange-500">
                bolt
              </span>
              Partnerships
            </h3>
            <p className="text-gray-600">
              Want to collaborate or bring Plater to your restaurant?
            </p>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            
            {/* NAME */}
            <div>
              <label className="block text-sm font-bold text-black mb-1">
                Name
              </label>
              <input
                type="text"
                {...register("name")}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.name ? "border-red-500" : "border-gray-200"
                } focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500`}
                placeholder="Your Name"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-bold text-black mb-1">
                Email
              </label>
              <input
                type="email"
                {...register("email")}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.email ? "border-red-500" : "border-gray-200"
                } focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* MESSAGE */}
            <div>
              <label className="block text-sm font-bold text-black mb-1">
                Message
              </label>
              <textarea
                rows={4}
                {...register("message")}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.message ? "border-red-500" : "border-gray-200"
                } focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500`}
                placeholder="How can we help?"
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin material-symbols-outlined">
                    sync
                  </span>
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </div>
      </div>
    </StaticPageWrapper>
  );
}