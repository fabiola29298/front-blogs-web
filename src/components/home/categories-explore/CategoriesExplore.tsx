
import { Search, Tag } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Card, CardContent   } from "@/src/components/ui/card"  


const categories = ["Desarrollo Web", "Diseño", "Tecnología", "Marketing Digital", "Productividad", "Tutoriales"]

 
export const CategoriesExplore = () => {
    return (
    <section>
      <div className="flex items-center mb-8">
        <Tag className="w-6 h-6 text-purple-400 mr-3" />
        <h3 className="text-3xl font-bold text-white">Explorar por Categorías</h3>
      </div>

      {/* Barra de búsqueda */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar blogs..."
            className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500"
          />
        </div>
      </div>

      {/* Grid de categorías */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <Card
            key={index}
            className="bg-gray-800/30 border-gray-700 hover:bg-purple-600/20 hover:border-purple-500 transition-all cursor-pointer group"
          >
            <CardContent className="p-6 text-center">
              <h4 className="font-semibold text-white group-hover:text-purple-300 transition-colors">{category}</h4>
              <p className="text-sm text-gray-400 mt-2">{Math.floor(Math.random() * 20) + 5} artículos</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Botón para ver todas las categorías */}
      <div className="text-center mt-8">
        <Button
          variant="outline"
          className="border-purple-500 text-purple-300 hover:bg-purple-600/20 bg-transparent"
        >
          Ver todas las categorías
        </Button>
      </div>
    </section>
      
    )
}