import { Card, CardContent, CardHeader } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { categories } from "@/src/data/categories.data"; // Asegúrate de importar el array de categorías

export const TopicsCard = () => {
  const topCategories = categories.slice(0, 6);

  return (
    <Card className="bg-purple border-none">
      <CardHeader>
        <h3 className="font-semibold text-white">Temas Populares</h3>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {/* Mapeamos sobre el array de categorías y renderizamos un Badge para cada una */}
          {topCategories.map((category) => (
            <Badge
              key={category.id}
              variant="purple"
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {category.title}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};


