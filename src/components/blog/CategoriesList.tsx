import { Badge } from "@/src/components/ui/badge"; // Importando el componente Badge

// Definir las props del componente
interface CategoriesListProps {
  categories: string[]; // Array de categorías que se pasará al componente
}

export const CategoriesList = ({ categories }: CategoriesListProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      <h3 className="font-semibold text-foreground text-sm">Categorias:</h3>
      {/* Mapear sobre el array de categorías y renderizar un Badge para cada categoría */}
      {categories.map((category, index) => (
        <Badge key={index} variant="secondary">
          {category}
        </Badge>
      ))}
    </div>
  );
};

