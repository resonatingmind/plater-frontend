"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

export default function GuestGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, setAuth } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      // Check if already authenticated in store
      if (isAuthenticated) {
        router.replace("/analytics");
        return;
      }

      // Check localStorage
      const token = localStorage.getItem("plater_token");
      const user = localStorage.getItem("plater_user");

      if (token && user) {
        try {
          const parsedUser = JSON.parse(user);
          setAuth(parsedUser, 'owner');
          router.replace("/analytics");
        } catch (e) {
          setIsChecking(false);
        }
      } else {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [isAuthenticated, router, setAuth]);

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
        <div className="w-8 h-8 border-4 border-black/10 border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}
