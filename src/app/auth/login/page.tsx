import { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/src/modules/auth/components/LoginForm";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your account to access your dashboard and create amazing content.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 via-blog-muted to-blog-neutral">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <div className="w-12 h-12 bg-gradient-to-br from-blog-light to-white rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg shadow-blog-purple/20 hover:shadow-blog-purple/30 transition-all duration-300 hover:scale-105">
              <Image
                src="/devi-hello.svg"
                alt="My logo"
                width={500}
                height={800}
              />
            </div>
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blog-light via-white to-blog-light bg-clip-text text-transparent mb-2">
            Welcome back
          </h1>
          <p className="text-blog-text-muted">
            Sign in to your account to continue your journey
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-blog-card backdrop-blur-md border border-blog-border rounded-2xl p-8 shadow-2xl shadow-blog-dark/40 hover:border-blog-border-hover hover:bg-blog-card-hover transition-all duration-300">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
