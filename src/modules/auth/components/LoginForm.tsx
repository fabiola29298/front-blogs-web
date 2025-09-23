"use client";

import { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { DiscordIcon } from "./DiscordIcon";
import { useLogin } from "../hooks/use-login";
import { LoginFormData, loginSchema } from "../validators/login.schema";
import { useForm } from "react-hook-form";
import { useOAuth } from "../hooks/use-oauth";
import { zodResolver } from '@hookform/resolvers/zod';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoginPending } = useLogin();
  const { initiateOAuth, isInitiatingOAuth } = useOAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
      rememberMe: false,
    },
  });

  const rememberMe = watch("rememberMe");

  const onSubmit = async (data: LoginFormData) => {
    try {
      console.log('sa');
      await login(data);
    } catch (error) {
      console.log({ error });
      // Error handled in the hook
    }
  };

  const handleGoogleLogin = () => {
    const redirectUri = `${location.origin}/auth/callback`;

    console.log({ redirectUri });
  };

  const handleDiscordLogin = async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');
      const redirectUri = `${baseUrl}/auth/callback`;

      await initiateOAuth({
        provider: "discord",
        redirectUri,
      });
    } catch (error) {
      console.error("Discord login failed:", error);
    }
  };

  const isLoading = isLoginPending || isInitiatingOAuth;

  return (
    <div className="space-y-6">
      {/* Email/Password Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          {/* Email Field */}
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-sm font-medium text-blog-light"
              style={{ color: "#E8D2FF" }}
            >
              Email Address
            </Label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4"
                style={{ color: "#E8D2FF", opacity: 0.6 }}
              />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="pl-10 h-12 bg-blog-input border-blog-border text-blog-light placeholder:text-blog-text-muted focus:border-blog-border-focus focus:bg-blog-input-focus transition-all duration-200 rounded-lg"
                {...register("identifier")}
                disabled={isLoading}
              />
            </div>
            {errors.identifier && (
              <p className="text-sm text-red-400">{errors.identifier.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-sm font-medium"
              style={{ color: "#E8D2FF" }}
            >
              Password
            </Label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4"
                style={{ color: "#E8D2FF", opacity: 0.6 }}
              />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="pl-10 pr-10 h-12 bg-blog-input border-blog-border text-blog-light placeholder:text-blog-text-muted focus:border-blog-border-focus focus:bg-blog-input-focus transition-all duration-200 rounded-lg"
                {...register("password")}
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 transition-colors"
                style={{ color: "#E8D2FF", opacity: 0.6 }}
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-400">{errors.password.message}</p>
            )}
          </div>
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="rememberMe"
              checked={rememberMe}
              onCheckedChange={(checked) => setValue("rememberMe", !!checked)}
              className="text-sm cursor-pointer text-blog-text-secondary hover:text-blog-light transition-colors"
              disabled={isLoading}
            />
            <Label
              htmlFor="rememberMe"
              className="text-sm cursor-pointer"
              style={{ color: "#E8D2FF", opacity: 0.8 }}
            >
              Remember me
            </Label>
          </div>

          {/* Forgot password link */}
          {/* <div className="text-right">
            <Link
              href="/auth/forgot-password"
              className="text-sm text-blog-text-secondary hover:text-blog-light transition-colors"
              style={{ color: "#E8D2FF", opacity: 0.8 }}
            >
              Forgot password?
            </Link>
          </div> */}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
        >
          Sign In
        </Button>
      </form>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div
            className="w-full border-t"
            style={{ borderColor: "rgba(232, 210, 255, 0.2)" }}
          />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 py-1 rounded-md bg-blog-muted/60 text-blog-text-muted text-sm">
            Or continue with
          </span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="space-y-3">
        {/* Google Button */}
        {/* <Button
          type="button"
          variant="outline"
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="w-full h-12 font-medium transition-all duration-200 flex items-center justify-center gap-3 rounded-lg border-2"
          style={{
            backgroundColor: "#FFFFFF",
            borderColor: "rgba(0, 0, 0, 0.1)",
            color: "#1F2937",
          }}
        >
          <GoogleIcon />
          Continue with Google
        </Button> */}

        {/* Discord Button */}
        <Button
          type="button"
          variant="outline"
          onClick={handleDiscordLogin}
          disabled={isLoading}
          className="w-full h-12 font-medium flex items-center justify-center gap-3 rounded-lg border-2"
          style={{
            backgroundColor: "#5865F2",
            borderColor: "#5865F2",
            color: "#FFFFFF",
          }}
        >
          <DiscordIcon />
          Continue with Discord
        </Button>
      </div>

      {/* Sign up link */}
      {/* <p
        className="text-center text-sm"
        style={{ color: "#E8D2FF", opacity: 0.7 }}
      >
        Don&apos;t have an account?{" "}
        <Link
          href="/auth/register"
          className="font-medium text-blog-light hover:text-white transition-colors"
        >
          Sign up
        </Link>
      </p> */}
    </div>
  );
}
