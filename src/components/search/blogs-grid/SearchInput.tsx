"use client"
import { Button } from "@/src/components/ui/button";
 
 
import { Input } from "@/src/components/ui/input" 
import { cn } from "@/src/lib/utils"
import { Search, Tag } from "lucide-react"
import Image from "next/image" 
import type React from "react" // Import React 
import { Card, CardContent   } from "@/src/components/ui/card"  


const categories = ["Desarrollo Web", "Diseño", "Tecnología",  "Productividad", "Tutoriales"]

 

export const SearchInput = () => {
  return (

  <section className="p-6">
    <div className="flex items-center mb-3">
      <Tag className="w-6 h-6 text-purple-400 mr-3" />
      <h3 className="text-3xl font-bold text-white">Explorar los blogs</h3>
    </div>

    {/* Barra de búsqueda */}
    <div className="w-full md:max-w-md grid grid-cols-3 gap-x-4 justify-start ">
      <div className="col-span-2 relative ">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          type="text"
          placeholder="Buscar blogs..."
          className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500"
        />
      </div>
        <div className="col-span-1">
          <Button
            variant="outline"
            className="border-purple-500 text-purple-300 hover:bg-purple-600/20 bg-transparent"
          >
            Buscar
          </Button>
        </div>
    </div>

    {/* Grid de categorías */}
    <div className="flex items-center my-4"> 
      <h3 className="text-sm font-semibold text-white">Categorias</h3>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-2 gap-y-4">
      {categories.map((category, index) => (
        <Card
          key={index}
          className="py-1 justify-center bg-gray-800/30 border-gray-700 hover:bg-purple-600/20 hover:border-purple-500 transition-all cursor-pointer group"
        >
          <CardContent className="p-1 text-center">
            <h4 className="font-semibold text-white text-sm group-hover:text-purple-300 transition-colors">{category}</h4>
            
          </CardContent>
        </Card>
      ))}
    </div>

  </section>

);
}
