"use client"

import type React from "react" 

import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar"

import type { Blog } from "@/src/interfaces/blog.interface"
import { getBlogs } from "@/src/data/blogs.data"

import { columns } from "@/src/components/admin/admin-data-table/columns"
import { DataTable } from "@/src/components/admin/admin-data-table/data-table"
import { useAuthStore } from "@/src/modules/auth/stores/auth.store"
import { useEffect, useState } from "react"
 
 
async function getData(): Promise<Blog[]> { 
  return getBlogs();
}

export default function AdminPage() {
  const { user} = useAuthStore()
  const [blogs, setBlogs] = useState<Blog[]>([]);

   useEffect(() => {
    getBlogs().then(setBlogs);
  }, []);

  return (
<div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}> 

   <div className="border-b flex-shrink-0">
    <div className="max-w-4xl mx-auto px-6 py-4">
      <div className="flex items-center mb-8">
            
        <h1 className="text-3xl font-bold text-white">Administración de los blogs</h1>
      </div> 
      <div className="flex  items-center justify-between md:w-md">

        <div className="flex gap-x-4 items-center">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold text-white">Administrador</h1>
            <p className="text-xs text-white">{user?.name}</p>
          </div>
        </div> 
            
      </div>
    </div> 
        
    <div className="max-w-4xl mx-auto px-6 py-4 text-white">
      <div className="flex items-center mb-1">
            
        <p className="text-xl font-bold text-white">Tabla de blogs</p>
      </div> 
      <div className="container mx-auto pb-10 ">
        <DataTable columns={columns} data={blogs} />
      </div>
    </div>
  </div>
</div>
  )
}
