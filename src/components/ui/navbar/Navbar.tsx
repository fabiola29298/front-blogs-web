"use client";

import { titleFont } from "@/src/config/fonts";

import Link from "next/link";
//import { House, Folder, Library } from 'lucide-react';
import { ActiveLink } from "../active-link/ActiveLink";
import { useAuthStore } from "@/src/modules/auth/stores/auth.store";
import { useLogout } from "@/src/modules/auth/hooks/use-logout";
import { Button } from "../button";
//const iconSize = 12;
//,icon: <House size={iconSize} />

export const Navbar = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { logout, isLogoutPending } = useLogout();

  const navItems = [
    { path: "/home", text: "Inicio" },
    { path: "/search", text: "Search" },
  ];

  if (!isAuthenticated) {
    navItems.push({ path: "/auth/login", text: "Login" });
  }

  if (isAuthenticated) {
    navItems.push({ path: "/my-profile", text: "My Profile" });
    navItems.push({ path: "/my-profile/new-blog", text: "New Blog" });
    navItems.push({ path: "/admin", text: "Admin" });
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <nav
      className="border-b border-gray-700"
      style={{ backgroundColor: "#130F20" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 text-white">
          {/* Logo */}
          <div>
            <Link href="/">
              <span className={`${titleFont.className} antialiased font-bold`}>
                BlogHub
              </span>
              <span> | Blogs</span>
            </Link>
          </div>
          {/* Menu Center */}
          <div className="hidden md:block">
            <div className="ml-10 flex gap-4 items-baseline">
              {navItems.map((navItem) => (
                <ActiveLink key={navItem.path} {...navItem} />
              ))}

              {isAuthenticated && (
                <Button onClick={handleLogout} disabled={isLogoutPending}>
                  {isLogoutPending ? "Logging out..." : "Logout"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
