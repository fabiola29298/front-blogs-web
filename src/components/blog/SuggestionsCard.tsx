
import { Separator } from "@/src/components/ui/separator"
import { Card, CardContent, CardHeader } from "@/src/components/ui/card" 
import { getBlogs } from "@/src/data/blogs.data"; 
import { Blog } from "@/src/interfaces/blog.interface"; 
interface Props {
    categories: string[]; 
}

export const SuggestionsCard = async ({ categories }: Props ) => {
 // Obtener los blogs
  const blogs: Blog[] = await getBlogs();  
  const filteredBlogs = blogs.filter((blog) =>
    blog.categories.some((category) => categories.includes(category))
  );

  // Obtener solo los primeros 4 blogs filtrados
  const topBlogs = filteredBlogs.slice(0, 4);

  return (
        <Card className="bg-purple border-none">
            <CardHeader>
            <h3 className="font-semibold text-white">Artículos Recomendados</h3>
            </CardHeader>
            <CardContent className="space-y-4">
            <div className="space-y-3">
                
                {topBlogs.map((blog) => (
                    <div key={blog.id}>
                      <article className="group cursor-pointer">
                        <h4 className="font-medium text-white group-hover:text-primary transition-colors leading-snug text-balance">
                          {blog.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                          <span>{blog.author.fullName}</span>
                          <span>•</span>
                          <span>{blog.readingTimeMinutes} min</span>
                        </div>
                      </article>
                      <Separator />
                    </div>
                  ))}

                 
            </div>
            </CardContent>
        </Card>
  );
};

