import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "@/modules/users/models/user.model";
import { Auth } from "../models/auth.model";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: number | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthActions {
  setAuth: (data: Auth) => void;

  setUser: (user: User) => void;

  setTokens: (tokens: {
    accessToken: string;
    refreshToken: string;
    expiresAt: number;
  }) => void;

  clearAuth: () => void;

  setLoading: (loading: boolean) => void;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  expiresAt: null,
  isAuthenticated: false,
  isLoading: false,
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      ...initialState,
      setAuth: ({ user, accessToken, refreshToken, expiresAt }) => {
        set({
          user,
          accessToken,
          refreshToken,
          expiresAt,
          isAuthenticated: true,
        });
      },

      setUser: (user) => set({ user }),

      setTokens: ({ accessToken, refreshToken, expiresAt }) => {
        set({ accessToken, refreshToken, expiresAt });
      },

      clearAuth: () => set(initialState),

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresIn: state.expiresAt,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
