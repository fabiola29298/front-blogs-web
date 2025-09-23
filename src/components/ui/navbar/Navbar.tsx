"use client";

import { titleFont } from "@/src/config/fonts";

import Link from "next/link";
//import { House, Folder, Library } from 'lucide-react';
import { ActiveLink } from "../active-link/ActiveLink";
import { useAuthStore } from "@/src/modules/auth/stores/auth.store";
import { useLogout } from "@/src/modules/auth/hooks/use-logout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { Button } from "../button";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { LogOut } from "lucide-react";
//const iconSize = 12;
//,icon: <House size={iconSize} />
const navItems = [
  { path: "/home", text: "Inicio" },
  { path: "/search", text: "Search" },

  { path: "/my-profile", text: "My Profile" },
  { path: "/my-profile/new-blog", text: "New Blog" },
  { path: "/admin", text: "Admin" },
];

export const Navbar = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { logout, isLogoutPending } = useLogout();

  const handleLogout = () => {
    logout();
  };

  if (!isAuthenticated) {
    return null; // Don't show navbar if not authenticated
  }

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

              <Button onClick={handleLogout} disabled={isLogoutPending}>
                {isLogoutPending ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
