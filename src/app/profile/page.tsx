"use client"

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/menu/Navbar";
import { BottomTabBar } from "@/components/menu/BottomTabBar";
import { useCartStore } from "@/store/cartStore";
import { EmptyState } from "@/components/menu/EmptyState";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();
    const { restaurantSlug } = useCartStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="min-h-[100dvh] bg-[#f8f9fa] flex flex-col items-center justify-center">
                <div className="w-8 h-8 border-4 border-zinc-200 border-t-black rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-[100dvh] bg-[#f8f9fa] font-[family-name:var(--font-inter)] select-none flex flex-col">
            <Navbar showBackButton />
            
            <main className="flex-grow w-full max-w-2xl mx-auto p-5 flex flex-col justify-center pb-24">
                <EmptyState 
                    title="Profile Coming Soon"
                    description="Personalized dining profiles and preferences are coming soon to Plater. You'll be able to track your favorite dishes and earn rewards."
                    icon="person"
                    actionLabel="Explore Restaurants"
                    onAction={() => router.push("/r")}
                    secondaryActionLabel="Go Back"
                    onSecondaryAction={() => router.back()}
                />
            </main>

            <BottomTabBar restaurantId={restaurantSlug} />
        </div>
    )
}
