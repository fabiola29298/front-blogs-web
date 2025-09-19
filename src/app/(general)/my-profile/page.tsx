
import type React from "react"
import {  CreateBlogButton, UserInfoCard} from "@/src/components"


export default function MyProfilePage() {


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
      </div>
    </div>
  )
}
