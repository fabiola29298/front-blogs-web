"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import { Button } from "@/src/components/ui/button";
import { BlogsGrid, SearchInput } from "@/src/components"; // Asegúrate de que BlogsGrid acepte Blog[]

import { categories as allCategories } from "@/src/data/categories.data";
import { Skeleton } from "@/src/components/ui/skeleton"; // Importa Skeleton para estados de carga
import { useSearchPosts } from "@/src/modules/posts/hooks/use-search-posts";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const urlCategorySlug = searchParams.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<
    string | null
  >(urlCategorySlug ? urlCategorySlug.toLowerCase() : null);
  const [loading, setLoading] = useState(true); // Estado de carga
  const [error, setError] = useState<string | null>(null); // Estado de error

  const { data } = useSearchPosts(searchQuery);
  const posts = data?.posts;

  // Efecto para cargar los blogs al montar el componente
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError(null);
        // const data = await getBlogs(); // Aquí usamos 'await'
        // setAllFetchedBlogs(data);
      } catch (err: unknown) {
        console.error("Error fetching blogs:", err);
        setError(
          "No se pudieron cargar los blogs. Intenta de nuevo más tarde."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []); // Se ejecuta solo una vez al montar

  // Efecto para sincronizar la categoría seleccionada con la URL
  useEffect(() => {
    setSelectedCategorySlug(
      urlCategorySlug ? urlCategorySlug.toLowerCase() : null
    );
  }, [urlCategorySlug]);

  const handleCategoryButtonClick = (slug: string) => {
    setSelectedCategorySlug(slug.toLowerCase());
  };

  const handleClearCategory = () => {
    setSelectedCategorySlug(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
        <div className="wrapper py-6 lg:w-3/4 lg:mx-auto ">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="mx-6 hidden md:block lg:block">
            <h3 className="text-xl font-bold text-white mb-3">
              Explorar los blogs
            </h3>
            <div className="flex flex-wrap justify-center gap-2 my-4">
              <Skeleton className="h-10 w-20 bg-gray-700" />
              <Skeleton className="h-10 w-24 bg-gray-700" />
              <Skeleton className="h-10 w-28 bg-gray-700" />
              {/* Más Skeletons si quieres para las categorías */}
            </div>
          </div>
          <BlogsGrid blogs={[]} loading={true} />{" "}
          {/* Pasa loading a BlogsGrid si lo soporta */}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
        <div className="wrapper py-6 lg:w-3/4 lg:mx-auto text-red-500 text-center">
          <p>{error}</p>
        </div>
      </div>
    );
  }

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
              className={`text-white border border-[#aaa] hover:text-purple-500 hover:border-purple-500 transition-all cursor-pointer ${
                selectedCategorySlug === null
                  ? "bg-purple-700"
                  : "bg-purple-500/20"
              }`}
              // Ajustado el bg-purple a un tono más específico para que se vea
            >
              Todas
            </Button>
            {allCategories.map((category) => (
              <Button
                key={category.id}
                onClick={() => handleCategoryButtonClick(category.slug)}
                className={`text-white border border-[#aaa] hover:text-purple-500 hover:border-purple-500 transition-all cursor-pointer ${
                  selectedCategorySlug === category.slug.toLowerCase()
                    ? "bg-purple-700"
                    : "bg-purple-500/20"
                }`}
              >
                {category.title}
              </Button>
            ))}
          </div>
        </div>
        <BlogsGrid blogs={posts || []} loading={true} />
      </div>
    </div>
  );
}
