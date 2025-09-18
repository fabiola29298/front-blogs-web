import { Search, Calendar, User, Tag } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge"
import { Navbar } from "@/src/components/ui/navbar/Navbar"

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

const categories = ["Desarrollo Web", "Diseño", "Tecnología", "Marketing Digital", "Productividad", "Tutoriales"]

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
      {/* Navbar */}
      <Navbar/>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Descubre el mundo del
            <span className="text-purple-400"> conocimiento</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 text-pretty">
            Explora artículos, tutoriales y recursos sobre tecnología, diseño y desarrollo web
          </p>
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">
            Explorar Blogs
          </Button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Últimos Blogs Section */}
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

        {/* Búsqueda y Categorías Section */}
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
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-700 py-8" style={{ backgroundColor: "#130F20" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4 className="text-xl font-bold text-white mb-2">BlogHub</h4>
            <p className="text-gray-400">Tu fuente de conocimiento en tecnología y desarrollo</p>
            <div className="mt-4 flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Términos
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacidad
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contacto
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
