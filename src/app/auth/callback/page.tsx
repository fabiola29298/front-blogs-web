"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useOAuth } from "@/src/modules/auth/hooks/use-oauth";

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { completeOAuth, clearOAuthState } = useOAuth();

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get("code");
      const state = searchParams.get("state");
      const error = searchParams.get("error");

      if (error) {
        console.error("OAuth error:", error);
        clearOAuthState();
        router.push("/auth/login?error=oauth_error");
        return;
      }

      if (!code || !state) {
        console.error("Missing OAuth parameters");
        clearOAuthState();
        router.push("/auth/login?error=missing_params");
        return;
      }

      try {
        await completeOAuth({ code, state });
      } catch (error) {
        console.error("OAuth completion failed:", error);
        router.push("/auth/login?error=oauth_failed");
      }
    };

    handleCallback();
  }, [searchParams, completeOAuth, clearOAuthState, router]);

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "hsl(255, 38%, 8%)" }}
    >
      <div className="text-center space-y-4">
        <Loader2
          className="h-8 w-8 animate-spin mx-auto"
          style={{ color: "hsl(280, 76%, 88%)" }}
        />
        <p
          className="text-lg font-medium"
          style={{ color: "hsl(280, 76%, 88%)" }}
        >
          Completing sign in...
        </p>
        <p
          className="text-sm opacity-70"
          style={{ color: "hsl(280, 76%, 88%)" }}
        >
          Please wait while we verify your account
        </p>
      </div>
    </div>
  );
}

export default function CallbackPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          style={{ backgroundColor: "hsl(255, 38%, 8%)" }}
        >
          <Loader2
            className="h-8 w-8 animate-spin"
            style={{ color: "hsl(280, 76%, 88%)" }}
          />
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}
