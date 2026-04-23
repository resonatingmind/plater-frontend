"use client"

import { Navbar } from "@/components/menu/Navbar";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { useCartStore } from "@/store/cartStore";

export default function ProfilePage() {
    const { restaurantSlug } = useCartStore();

    return (
        <div className="min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] select-none flex flex-col">
            <Navbar showBackButton />
            
            <main className="flex-grow w-full max-w-2xl mx-auto p-5 pb-24">
                <div className="mb-6 py-4">
                    <h2 className="font-[family-name:var(--font-manrope)] font-extrabold text-[1.25rem] text-black tracking-tight">
                        Profile
                    </h2>
                    <p className="text-[#76777d] text-sm font-semibold tracking-tight">
                        Personalize your dining experience
                    </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-[rgba(0,0,0,0.04)] text-center py-12">
                     <div className="w-20 h-20 bg-[#f8f9fa] rounded-full flex items-center justify-center mx-auto mb-4 border border-[rgba(0,0,0,0.04)]">
                        <span className="material-symbols-outlined text-4xl text-[#76777d]">person</span>
                     </div>
                     <h3 className="font-bold text-lg text-black mb-1">Coming Soon</h3>
                     <p className="text-sm text-[#76777d] max-w-[240px] mx-auto">
                        In-app personalized profiles and preferences are coming soon to Plater.
                     </p>
                </div>
            </main>

            <BottomTabBar restaurantId={restaurantSlug} />
        </div>
    )
}

