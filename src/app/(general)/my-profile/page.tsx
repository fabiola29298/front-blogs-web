
import type React from "react"
import {  CreateBlogButton, MyBlogsDataTable, UserInfoCard} from "@/src/components"
import { columns } from "@/src/components/my-profile/my-blogs-data-table/columns"
import type { Blog } from "@/src/interfaces/blog.interface"
import { getBlogs } from "@/src/data/blogs.data"
import { DataTable } from "@/src/components/my-profile/my-blogs-data-table/data-table"
 
async function getData(): Promise<Blog[]> {
  // Fetch data from your API here.
  return getBlogs();
}

export default async function MyProfilePage() {
  const data = await getData()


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

          <UserInfoCard/>
          <CreateBlogButton/>
            
          </div>
        </div> 
        
        <div className="max-w-4xl mx-auto px-6 py-4 text-white">
          <div className="flex items-center mb-1">
            
            <p className="text-xl font-bold text-white">Mis blogs</p>
          </div> 
          <div className="container mx-auto pb-10 ">
            <DataTable columns={columns} data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}
