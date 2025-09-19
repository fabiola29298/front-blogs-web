import { Calendar, User } from "lucide-react" 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge" 
// Datos de ejemplo para los blogs
const latestBlogs = [
  {
    id: 1,
    title: "Introducción a React 18: Nuevas características",
    excerpt: "Descubre las últimas funcionalidades de React 18 y cómo pueden mejorar tus aplicaciones web.",
    author: "María González",
    date: "2024-01-15",
    category: "Desarrollo Web",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Diseño UX/UI: Tendencias 2024",
    excerpt: "Las tendencias más importantes en diseño de interfaces que marcarán este año.",
    author: "Carlos Ruiz",
    date: "2024-01-12",
    category: "Diseño",
    readTime: "8 min",
  },
  {
    id: 3,
    title: "Inteligencia Artificial en el desarrollo",
    excerpt: "Cómo la IA está transformando la manera en que desarrollamos software.",
    author: "Ana López",
    date: "2024-01-10",
    category: "Tecnología",
    readTime: "6 min",
  },
]

export const LastBlog = () => {
    return (
    <section className="mb-16">
      <div className="flex items-center mb-8">
        <Calendar className="w-6 h-6 text-purple-400 mr-3" />
        <h3 className="text-3xl font-bold text-white">Últimos Blogs</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {latestBlogs.map((blog) => (
          <Card key={blog.id} className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-colors">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary" className="bg-purple-600/20 text-purple-300 border-purple-600/30">
                  {blog.category}
                </Badge>
                <span className="text-sm text-gray-400">{blog.readTime}</span>
              </div>
              <CardTitle className="text-white hover:text-purple-300 transition-colors cursor-pointer">
                {blog.title}
              </CardTitle>
              <CardDescription className="text-gray-300">{blog.excerpt}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-gray-400">
                <User className="w-4 h-4 mr-2" />
                <span className="mr-4">{blog.author}</span>
                <Calendar className="w-4 h-4 mr-2" />
                <span>{blog.date}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
      
    )
}