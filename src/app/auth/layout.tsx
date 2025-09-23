import "reflect-metadata";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s - BlogDevTalles",
    default: "Authentication - BlogName",
  },
  description: "Secure authentication for your blogging platform.",
};

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen">
      <div className="px-0 sm:px-10" style={{ backgroundColor: "#1A1330" }}>
        {children}
      </div>
    </div>
  );
}
