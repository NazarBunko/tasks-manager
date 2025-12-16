"use client";

import { create } from "zustand";
import { apiClient } from "@/lib/api-client";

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

  setAuthState: (
    status: SessionStatus,
    userData: User | null,
    token: string | null
  ) => void;
  setUnreadCount: (count: number) => void;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  user: null,
  accessToken: null,

  setAuthState: (status, userData, token) =>
    set({ status, user: userData, accessToken: token }),

  setUnreadCount: (count) =>
    set((state) => ({
      user: state.user ? { ...state.user, unread_messages_count: count } : null,
    })),

  logout: () =>
    set({ status: "unauthenticated", user: null, accessToken: null }),

  checkAuth: async () => {
    set({ status: "loading" });
    try {
      const { data } = await apiClient.post("/auth/refresh");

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
