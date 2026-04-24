"use client";

import React from "react";
import { Navbar } from "@/components/menu/Navbar";
import { EmptyState } from "@/components/menu/EmptyState";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/services/apiClient";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface Restaurant {
  id: string;
  name: string;
  publicId: string;
  logoUrl: string | null;
  city: string | null;
  state: string | null;
}

export default function RestaurantExplorerPage() {
  const router = useRouter();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["restaurants"],
    queryFn: async () => {
      const res = await apiClient.get("/guest/restaurants");
      return res.data.data as Restaurant[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return (
    <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col font-[family-name:var(--font-inter)] selection:bg-[#fd8b00]/20">
      <Navbar />
      
      <main className="flex-grow w-full max-w-4xl mx-auto px-5 py-8 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-black/5 px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider text-black/40 mb-4">
            <span className="w-1.5 h-1.5 bg-[#F15E22] rounded-full animate-pulse" />
            Live Discovery
          </div>
          <h1 className="font-[family-name:var(--font-manrope)] font-black text-[2.5rem] text-black tracking-tight mb-2 leading-none">
            Discover <span className="text-[#F15E22]">Restaurants</span>
          </h1>
          <p className="text-[#76777d] text-base font-medium max-w-md">
            Explore the best dining spots powered by Plater&apos;s digital ordering system.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <RestaurantSkeleton key={i} />
            ))}
          </div>
        ) : isError || !data || data.length === 0 ? (
          <div className="py-12">
            <EmptyState 
              title="No Restaurants Available"
              description="We're currently onboarding more premium dining spots. Check back soon for exciting new options!"
              icon="explore"
              actionLabel="Return Home"
              onAction={() => router.push("/")}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.map((restaurant, index) => (
              <motion.div
                key={restaurant.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => router.push(`/r/${restaurant.publicId}`)}
                className="group bg-white rounded-[2rem] p-5 border border-[rgba(0,0,0,0.03)] shadow-[0px_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0px_20px_64px_rgba(0,0,0,0.12)] hover:border-black/5 transition-all duration-500 cursor-pointer flex items-center gap-6"
              >
                <div className="w-24 h-24 rounded-3xl bg-[#f8f9fa] flex-shrink-0 flex items-center justify-center overflow-hidden border border-[rgba(0,0,0,0.04)] group-hover:scale-105 transition-transform duration-500">
                  {restaurant.logoUrl ? (
                    <img src={restaurant.logoUrl} alt={restaurant.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-4xl text-black/10">storefront</span>
                  )}
                </div>
                
                <div className="flex-grow min-w-0">
                  <h3 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] text-black truncate mb-1 group-hover:text-[#F15E22] transition-colors">
                    {restaurant.name}
                  </h3>
                  {(restaurant.city || restaurant.state) && (
                    <p className="text-[#76777d] text-sm font-semibold flex items-center gap-1.5 mb-3 opacity-70">
                      <span className="material-symbols-outlined text-[1.125rem]">location_on</span>
                      {restaurant.city}{restaurant.city && restaurant.state ? ', ' : ''}{restaurant.state}
                    </p>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="bg-black text-[0.6rem] font-black px-3 py-1.5 rounded-xl text-white uppercase tracking-widest shadow-lg shadow-black/5 group-hover:bg-[#F15E22] transition-colors">
                      View Menu
                    </span>
                  </div>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-[#f8f9fa] flex items-center justify-center text-[#76777d] group-hover:bg-black group-hover:text-white transition-all duration-500 group-hover:translate-x-1">
                  <span className="material-symbols-outlined text-[1.5rem]">arrow_forward</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <div className="h-[80px]" />
      <BottomTabBar restaurantId="discovery" />
    </div>
  );
}

function RestaurantSkeleton() {
  return (
    <div className="bg-white rounded-[2rem] p-5 border border-transparent shadow-[0px_4px_24px_rgba(0,0,0,0.02)] flex items-center gap-6 animate-pulse">
      <div className="w-24 h-24 rounded-3xl bg-gray-100 flex-shrink-0" />
      <div className="flex-grow min-w-0">
        <div className="h-6 w-32 bg-gray-100 rounded-lg mb-2" />
        <div className="h-4 w-24 bg-gray-50 rounded-lg mb-4" />
        <div className="h-8 w-20 bg-gray-100 rounded-xl" />
      </div>
      <div className="w-12 h-12 rounded-2xl bg-gray-50 flex-shrink-0" />
    </div>
  );
}
