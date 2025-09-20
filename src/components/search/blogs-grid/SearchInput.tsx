//src/components/search/blogs-grid/BlogsGrid.tsx
"use client"

import React from "react";

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input" 
import { Search, Tag } from "lucide-react"

interface SearchInputProps {
  value: string; // El valor actual del input de búsqueda
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // Función para actualizar el valor
   }

export const SearchInput : React.FC<SearchInputProps> = ({ 
  value,
  onChange
  }) => {
  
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
          value={value} 
          onChange={onChange}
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



     
  </section>

);
}
