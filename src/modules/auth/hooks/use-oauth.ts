import "reflect-metadata";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useOAuthStore } from "../stores/oauth.store";
import { OAuthProvider } from "../services/oauth.service";
import { container } from "tsyringe";
import { OAuthUseCase } from "../services/oauth.usecase";
import { useAuthStore } from "../stores/auth.store";

export const useOAuth = () => {
  const oauthUseCase = container.resolve(OAuthUseCase);
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    state,
    provider,
    redirectUri,
    isOAuthLoading,
    setOAuthState,
    clearOAuthState,
  } = useOAuthStore();

  const { isAuthenticated, isLoading } = useAuthStore();

  const initiateOAuthMutation = useMutation({
    mutationFn: ({
      provider,
      redirectUri,
    }: {
      provider: OAuthProvider;
      redirectUri: string;
    }) => {
      return oauthUseCase.initiateOAuth(provider, redirectUri);
    },
    onSuccess: (data) => {
      setOAuthState(data.state, data.provider, data.redirectUri);
      location.href = data.url;
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to initiate OAuth");
    },
  });

  const completeOAuthMutation = useMutation({
    mutationFn: ({ code, state }: { code: string; state: string }) => {
      return oauthUseCase.completeOAuth(code, state);
    },
    onSuccess: () => {
      toast.success("Successfully logged in!");
      clearOAuthState();
      router.push("/admin");
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "OAuth login failed");
      clearOAuthState();
    },
  });

  return {
    // State
    isAuthenticated,
    isLoading: isLoading || isOAuthLoading,
    oauthState: { state, provider, redirectUri },

    // Actions
    initiateOAuth: initiateOAuthMutation.mutateAsync,
    completeOAuth: completeOAuthMutation.mutateAsync,
    clearOAuthState,

    // Status
    isInitiatingOAuth: initiateOAuthMutation.isPending,
    isCompletingOAuth: completeOAuthMutation.isPending,
  };
};
