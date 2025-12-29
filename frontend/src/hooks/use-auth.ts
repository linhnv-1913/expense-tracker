// T158: useAuth hook for authentication operations
"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { toast } from "sonner";

export function useAuth() {
  const router = useRouter();
  const { token, user, login, logout: storeLogout } = useAuthStore();

  const isAuthenticated = !!token;

  // T164: Auto token refresh (placeholder for future implementation)
  // This would be implemented with JWT expiry checking and refresh token flow
  const refreshToken = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Token refresh failed");
      }

      const data = await response.json();
      login(data.accessToken, user!);
    } catch (error) {
      console.error("Token refresh error:", error);
      logout();
    }
  };

  const logout = () => {
    storeLogout();
    toast.success("Đã đăng xuất");
    router.replace("/login");
  };

  const requireAuth = () => {
    if (!isAuthenticated) {
      router.replace("/login");
      return false;
    }
    return true;
  };

  return {
    isAuthenticated,
    token,
    user,
    login,
    logout,
    refreshToken,
    requireAuth,
  };
}
