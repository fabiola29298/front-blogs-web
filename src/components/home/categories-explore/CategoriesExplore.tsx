
import { Tag } from "lucide-react"
import { Button } from "@/src/components/ui/button"  
import { categories } from "@/src/data/categories.data";  
import Link from 'next/link';
import { Badge } from "@/src/components/ui/badge";
 
export const CategoriesExplore = () => {
    return (
    <section>
      <div className="flex items-center mb-8">
        <Tag className="w-6 h-6 text-purple-400 mr-3" />
        <h3 className="text-3xl font-bold text-white">Explorar por Categorías</h3>
      </div>
      {/* Grid de categorías */}
      <div className="flex flex-wrap gap-2">
          
        {categories.map((category) => (
          <Link 
            key={category.id} 
            href={`/search?category=${category.slug}`}
          >
            <Badge
              
              className="bg-gray-800/30 border-gray-700 hover:bg-purple-600/20 hover:border-purple-500 transition-all cursor-pointer group text-sm"
            >
              {category.title}
            </Badge>
          </Link>
        ))}
      </div>
      

      {/* Botón para ver todas las categorías */}
      <div className="text-center mt-8">
        
        <Link href="/search" passHref>
          <Button
            variant="outline"
            className="border-purple-500 text-purple-300 hover:bg-purple-600/20 bg-transparent"
          >
            Ver todas las categorías
          </Button>
        </Link>
      </div>
    </section>
      
    )
}