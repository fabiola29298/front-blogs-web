import "reflect-metadata";
import { useRouter } from "next/navigation";
import { container } from "tsyringe";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../stores/auth.store";
import { LoginUseCase } from "../services/login.usecase";

export const useLogout = () => {
  const loginUseCase = container.resolve(LoginUseCase);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, isAuthenticated, isLoading } = useAuthStore();

  const logoutMutation = useMutation({
    mutationFn: () => loginUseCase.logout(),
    onSuccess: () => {
      toast.success("Logged out successfully");
      router.push("/");
      queryClient.clear();
    },
    onError: (error) => {
      toast.error(error.message || "Logout failed");
    },
  });

  return {
    // State
    user: user,
    isAuthenticated,
    isLoading: isLoading,

    // Actions
    logout: logoutMutation.mutateAsync,

    // Status
    isLogoutPending: logoutMutation.isPending,
  };
};
