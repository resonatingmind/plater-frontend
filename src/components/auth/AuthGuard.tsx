"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, setAuth } = useAuthStore();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      // If store says authenticated, we're good
      if (isAuthenticated) {
        setIsChecking(false);
        return;
      }

      // Check localStorage as well (for hydration)
      const token = localStorage.getItem("plater_token");
      const user = localStorage.getItem("plater_user");
      const role = localStorage.getItem("plater_role"); // assuming role might be stored

      if (token && user) {
        try {
          setAuth(JSON.parse(user), (role as any) || 'owner');
          setIsChecking(false);
        } catch (e) {
          router.replace("/login");
        }
      } else {
        router.replace("/login");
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
