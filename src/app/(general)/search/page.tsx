"use client"

import React, { useState, useEffect } from "react";
import { useSearchParams } from 'next/navigation';

import { Button } from "@/src/components/ui/button";
import { BlogsGrid, SearchInput } from "@/src/components";

import { getBlogs } from "@/src/data/blogs.data";
import { categories as allCategories } from "@/src/data/categories.data";
 

export default function SearchPage() {
  const searchParams = useSearchParams();
  const urlCategorySlug = searchParams.get('category');

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(
    urlCategorySlug ? urlCategorySlug.toLowerCase() : null
  );

  const blogs = getBlogs();

  useEffect(() => {
     
    setSelectedCategorySlug(urlCategorySlug ? urlCategorySlug.toLowerCase() : null);
  }, [urlCategorySlug]);  

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      searchQuery === "" || blog.title.toLowerCase().includes(searchQuery.toLowerCase());
      // Nota: Añadí `searchQuery === ""` para que si la búsqueda está vacía, no filtre.
      // Puedes ajustar esto si prefieres que la búsqueda vacía no muestre nada.

    const matchesCategory = selectedCategorySlug
      ? blog.category_slugs  
          .map(slug => slug.toLowerCase())  
          .includes(selectedCategorySlug.toLowerCase())
      : true;

    return matchesSearch && matchesCategory;
  });

  const handleCategoryButtonClick = (slug: string) => {
    setSelectedCategorySlug(slug.toLowerCase());
  };

  const handleClearCategory = () => {
    setSelectedCategorySlug(null);
  };


  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
      <div className="wrapper py-6 lg:w-3/4 lg:mx-auto ">
        <SearchInput
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {/* Botones de categorías */}
        <div className="mx-6 hidden md:block lg:block">
          <div className="flex items-center mb-3 ">
            <h3 className="text-xl font-bold text-white">Explorar los blogs</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-2 my-4">
          
           
            <Button
              onClick={handleClearCategory}
              className={`text-white border border-[#aaa] hover:text-purple-500 hover:border-purple-500 transition-all cursor-pointer ${selectedCategorySlug === null ? 'bg-purple-700' : 'bg-purple'}`}
            >
              Todas
            </Button>
            {allCategories.map((category) => (
              <Button
                key={category.id}
                onClick={() => handleCategoryButtonClick(category.slug)}
                className={`text-white border border-[#aaa] hover:text-purple-500 hover:border-purple-500 transition-all cursor-pointer ${selectedCategorySlug === category.slug.toLowerCase() ? 'bg-purple-700' : 'bg-purple'}`}
              >
                {category.title}
              </Button>
            ))}
          </div>
        </div>
        <BlogsGrid blogs={filteredBlogs} />
      </div>
    </div>
  )
}