import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id?: string;
  email: string;
  name?: string;
  picture?: string; // Changed from avatar to picture for Google OAuth
  currency?: string;
}

interface AuthState {
  user: User | null;
  token: string | null; // Simplified to single token
  login: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      login: (token, user) => set({ token, user }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: "auth-storage",
    }
  )
);
