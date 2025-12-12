"use client";

import { create } from "zustand";

export interface User {
  id: string;
  email: string;
  username?: string | null;
  role?: string | null;
  unread_messages_count?: number;
  rating_array?: number[];
  average_rating?: number;
}

type SessionStatus = "authenticated" | "unauthenticated" | "loading";

interface AuthState {
  status: SessionStatus;
  user: User | null;
  accessToken: string | null;
  
  setAuthState: (status: SessionStatus, userData: User | null, token: string | null) => void;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  user: null,
  accessToken: null,

  setAuthState: (status, userData, token) =>
    set({ status, user: userData, accessToken: token }),

  logout: () => set({ status: "unauthenticated", user: null, accessToken: null }),

  checkAuth: async () => {
    set({ status: "loading" });
    try {
      const res = await fetch("http://localhost:3001/auth/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Session expired");
      }

      const data = await res.json();

      set({
        status: "authenticated",
        accessToken: data.accessToken,
        user: data.user,
      });
    } catch (error) {
      set({ status: "unauthenticated", user: null, accessToken: null });
    }
  },
}));