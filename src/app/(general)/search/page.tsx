//src/app/(general)/search/page.tsx
"use client"


import React, { useState } from "react";
import { BlogsGrid, SearchInput } from "@/src/components"
import { getBlogs } from "@/src/data/blogs.data"; 

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState(""); 
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null); 

  const blogs = getBlogs();  

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory
      ? blog.categories.includes(selectedCategory)
      : true;

    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
      
      <div className="wrapper py-6 lg:w-3/4 lg:mx-auto ">
        <SearchInput 
          value={searchQuery} 
        onChange={(e) => setSearchQuery(e.target.value)}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        />
        <BlogsGrid blogs={filteredBlogs} />
      </div>
    </div>
  )
}
