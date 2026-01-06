// components/Admin/AdminGuard.jsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export function AdminGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);
  
  const { user, isAuthenticated, isLoading } = useAuthStore();

  useEffect(() => {
    // Check localStorage directly (synchronous) to avoid black screen
    const checkAuth = () => {
      try {
        const storedAuth = localStorage.getItem("auth-storage");
        
        if (!storedAuth) {
          console.log("❌ No auth data found - redirecting to login");
          router.push(`/login`);
          return;
        }

        const parsedAuth = JSON.parse(storedAuth);
        const { state } = parsedAuth;
        
        console.log("🔍 Auth check:", {
          isAuthenticated: state?.isAuthenticated,
          userRole: state?.user?.role,
          hasToken: !!state?.token
        });

        if (!state?.isAuthenticated || state?.user?.role !== "admin") {
          console.log("❌ Not authenticated or not admin - redirecting");
          router.push(`/login`);
          return;
        }

        // Verify token with backend (optional but recommended)
        // verifyTokenWithBackend(state.token);

        console.log("✅ Admin access granted");
        setIsReady(true);
        
      } catch (error) {
        console.error("❌ Auth check error:", error);
        router.push(`/login`);
      }
    };

    // Small delay to ensure Zustand has hydrated
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
    
  }, [pathname, router]);

  // Optional: Verify token validity with backend
//   const verifyTokenWithBackend = async (token) => {
//     try {
//       const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${token}`
//         }
//       });

//       if (!response.ok) {
//         console.log("❌ Token invalid - logging out");
//         useAuthStore.getState().logout();
//         router.push(`/login?redirect=${pathname}`);
//       }
//     } catch (error) {
//       console.error("Token verification error:", error);
//       // Don't redirect on network error, allow offline usage
//     }
//   };

  // Show loading spinner
  if (!isReady || isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e0d] flex items-center justify-center">
        <div className="text-center">
          {/* Animated Spinner */}
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-[#1a2420] rounded-full"></div>
            <div className="absolute inset-0 border-4 border-[#6ee7b7] rounded-full border-t-transparent animate-spin"></div>
          </div>
          
          <p className="text-[#6ee7b7] text-lg font-medium animate-pulse">
            Verifying credentials...
          </p>
          <p className="text-[#6b8877] text-sm mt-2">
            Please wait a moment
          </p>
        </div>
      </div>
    );
  }

  // Render protected content
  return <>{children}</>;
}