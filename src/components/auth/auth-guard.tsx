"use client";

import { container } from "tsyringe";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from "react";
import { LoginUseCase } from "@/src/modules/auth/services/login.usecase";
import { useAuthStore } from "@/src/modules/auth/stores/auth.store";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
  fallback?: React.ReactNode;
}

export function AuthGuard({
  children,
  requireAuth = true,
  redirectTo = "/auth/login",
  fallback = <AuthLoadingSpinner />,
}: AuthGuardProps) {
  const router = useRouter();
  const { isAuthenticated, isLoading, user, accessToken } = useAuthStore();
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      // If we have a token but no user, try to get current user
      if (accessToken && !user && !isLoading) {
        try {
          const loginUseCase = container.resolve(LoginUseCase);
          await loginUseCase.getCurrentUser();
        } catch (error) {
          console.error("Failed to get current user:", error);
          // Token might be invalid, let the user re-authenticate
        }
      }
      setIsInitialized(true);
    };

    initializeAuth();
  }, [accessToken, user, isLoading]);

  useEffect(() => {
    if (!isInitialized || isLoading) return;

    if (requireAuth && !isAuthenticated) {
      router.push(redirectTo);

      return;
    }

    if (!requireAuth && isAuthenticated) {
      router.push("/admin");

      return;
    }
  }, [isAuthenticated, requireAuth, redirectTo, router, isInitialized, isLoading]);

  // Show loading while initializing or checking auth
  if (!isInitialized || isLoading) {
    return fallback;
  }

  // If auth is required and user is not authenticated, don't render children
  if (requireAuth && !isAuthenticated) {
    return fallback;
  }

  // If auth is not required and user is authenticated, don't render children (will redirect)
  if (!requireAuth && isAuthenticated) {
    return fallback;
  }

  return <>{children}</>;
}


// Loading spinner component
function AuthLoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blog-background">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blog-purple to-blog-accent rounded-full flex items-center justify-center shadow-blog-glow animate-pulse">
          <div className="w-8 h-8 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-blog-text-primary">Loading...</h3>
          <p className="text-sm text-blog-text-muted">Checking authentication status</p>
        </div>
      </div>
    </div>
  );
}
