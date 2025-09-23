import { container } from "tsyringe";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LoginRequestDto } from "../dtos/login.dto";
import { useAuthStore } from "../stores/auth.store";
import { useRouter } from "next/navigation";
import { LoginUseCase } from "../services/login.usecase";

export const useLogin = () => {
  const loginUseCase = container.resolve(LoginUseCase);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, isAuthenticated, isLoading } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: (data: LoginRequestDto) => loginUseCase.login(data),
    onSuccess: () => {
      toast.success("Welcome back!");
      router.push("/admin");
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Login failed");
    },
  });

  return {
    // State
    user: user,
    isAuthenticated,
    isLoading: isLoading || loginMutation.isPending,

    // Actions
    login: loginMutation.mutateAsync,

    // Status
    isLoginPending: loginMutation.isPending,
  };
};
