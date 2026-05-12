import { create } from "zustand";
import { apiClient } from "@/lib/api";
import { extractErrorMessage } from "@/lib/errorHandler";
import { useChatStore } from "./chatStore";

interface User {
  id: number;
  username: string;
  email: string;
  full_name?: string;
  is_active: boolean;
  created_at: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    username: string,
    email: string,
    password: string,
    fullName?: string,
  ) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      // Clear old chat data before logging in
      useChatStore.getState().reset();
      
      const data = await apiClient.login(email, password);
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);

      const user = await apiClient.getCurrentUser();
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      const errorMessage = extractErrorMessage(error, "Login failed");
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  register: async (
    username: string,
    email: string,
    password: string,
    fullName?: string,
  ) => {
    set({ isLoading: true, error: null });
    try {
      await apiClient.register(username, email, password, fullName);
      set({ isLoading: false });
    } catch (error: any) {
      const errorMessage = extractErrorMessage(error, "Registration failed");
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    set({ user: null, isAuthenticated: false });
    // Clear chat state when logging out
    useChatStore.getState().reset();
  },

  checkAuth: async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      set({ isAuthenticated: false });
      useChatStore.getState().reset();
      return;
    }

    try {
      const user = await apiClient.getCurrentUser();
      set({ user, isAuthenticated: true });
    } catch (error) {
      set({ isAuthenticated: false });
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      useChatStore.getState().reset();
    }
  },

  clearError: () => set({ error: null }),
}));
