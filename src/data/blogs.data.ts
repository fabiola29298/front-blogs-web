// src/data/blogs.data.ts

import { ApiResponse, Blog } from "@/src/interfaces/blog.interface";

//const API_URL = 'http://localhost:3001/api/v1/posts';
const API_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/posts`;

export async function getBlogs(): Promise<Blog[]> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 60 }, // Revalida los datos cada 60 segundos
    });

    if (!response.ok) {
      console.error(`Error al obtener los blogs: ${response.status} ${response.statusText}`);
      throw new Error('Failed to fetch blogs');
    }

    const result: ApiResponse = await response.json();

     
    if (!result.success || !Array.isArray(result.data)) {
        console.error("La respuesta de la API no tiene el formato esperado:", result);
        throw new Error("Invalid API response format");
    }

    return result.data;  
  } catch (error) {
    console.error("Hubo un problema con la operación fetch:", error);
    return [];  
  }
}