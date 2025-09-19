"use client"
import { BlogsGrid, SearchInput } from "@/src/components"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input" 
import { cn } from "@/src/lib/utils"
import { Search, Tag } from "lucide-react"
import Image from "next/image" 
import type React from "react" // Import React 
import { Card, CardContent   } from "@/src/components/ui/card"  


const categories = ["Desarrollo Web", "Diseño", "Tecnología", "Marketing Digital", "Productividad", "Tutoriales"]

 
export default function SearchPage() {
  
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
      
       
      {/* TODO: Buscados de blogs */}
      {/* TODO:  Listado de categorias */}
      {/* TODO: Grid de blogs */}
      <div className="wrapper py-6 lg:w-3/4 lg:mx-auto ">
      <SearchInput/>
      <BlogsGrid/>
      </div>
    </div>
  )
}
