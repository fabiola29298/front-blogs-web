"use client";

import type React from "react";
import {
  CreateBlogButton,
  UserInfoCard,
} from "@/src/components";
import { columns } from "@/src/components/my-profile/my-blogs-data-table/columns";
import { DataTable } from "@/src/components/my-profile/my-blogs-data-table/data-table";
import { useAuthStore } from "@/src/modules/auth/stores/auth.store";
import { Blog } from "@/src/interfaces";
import { useEffect, useState } from "react";
import { getBlogs } from "@/src/data/blogs.data";

export default function MyProfilePage() {
  const { user, isAuthenticated } = useAuthStore();
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    getBlogs().then(setBlogs);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
      {/* TODO: Card de info del usuario */}

      {/* TODO: Listado de sus blogs */}

      <div className="border-b flex-shrink-0">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center mb-8">
            <h1 className="text-3xl font-bold text-white">Mi Perfil</h1>
          </div>
          <div className="flex  items-center justify-between md:w-md">
            <UserInfoCard user={user || undefined} />
            <CreateBlogButton />
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-4 text-white">
          <div className="flex items-center mb-1">
            <p className="text-xl font-bold text-white">Mis blogs</p>
          </div>
          <div className="container mx-auto pb-10 ">
            <DataTable columns={columns} data={blogs} />
          </div>
        </div>
      </div>
    </div>
  );
}
