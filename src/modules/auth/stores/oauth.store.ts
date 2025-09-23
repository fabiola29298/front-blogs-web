import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OAuthState {
  state: string | null;
  provider: string | null;
  redirectUri: string | null;
  isOAuthLoading: boolean;
}

interface OAuthActions {
  setOAuthState: (state: string, provider: string, redirectUri: string) => void;
  clearOAuthState: () => void;
  setOAuthLoading: (loading: boolean) => void;
}

export const useOAuthStore = create<OAuthState & OAuthActions>()(
  persist(
    (set) => ({
      state: null,
      provider: null,
      redirectUri: null,
      isOAuthLoading: false,

      setOAuthState: (state, provider, redirectUri) => {
        set({ state, provider, redirectUri });
      },

      clearOAuthState: () => {
        set({
          state: null,
          provider: null,
          redirectUri: null,
          isOAuthLoading: false,
        });
      },

      setOAuthLoading: (isOAuthLoading) => set({ isOAuthLoading }),
    }),
    {
      name: "oauth-storage",
      partialize: (state) => ({
        state: state.state,
        provider: state.provider,
        redirectUri: state.redirectUri,
      }),
    }
  )
);
