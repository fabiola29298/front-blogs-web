"use client"
import { BlogsGrid, SearchInput } from "@/src/components"
import type React from "react" // Import React 


export default function SearchPage() {
  
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
      
      <div className="wrapper py-6 lg:w-3/4 lg:mx-auto ">
      <SearchInput/>
      <BlogsGrid/>
      </div>
    </div>
  )
}
