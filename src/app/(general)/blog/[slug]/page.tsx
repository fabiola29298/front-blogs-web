//src/app/(general)/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { getBlogs } from '@/src/data/blogs.data';
import { formatDate } from "@/src/lib/utils"
import { CategoriesList, UserInfoCardContent, SuggestionsCard, TopicsCard } from "@/src/components"
import { Badge } from "@/src/components/ui/badge"
import { Button } from "@/src/components/ui/button"
import { Card, CardContent, CardHeader } from "@/src/components/ui/card"
import { Calendar, Clock, Heart, MessageCircle, Share2, Bookmark } from "lucide-react"
import Image from 'next/image';

interface Props {
  params: {
    slug: string;
  };
}

export default function BlogBySlugPage( { params }: Props ) {

  const { slug } = params;
  const dataBlogs =  getBlogs();
  const blog = dataBlogs.find( blog => blog.slug === slug );

  if ( !blog ) {
    notFound();
  }

  const categories = blog.categories;


  return (
    
  <div className="min-h-screen">
     

    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* Main Content */}
        <article className="lg:col-span-2 space-y-8">
          {/* Article Header */}
          <div className="space-y-6">
            <CategoriesList categories={categories}/> 

            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
              {blog.title}
            </h1>

            <p className="text-xl text-[#aaa] leading-relaxed text-pretty">
              {blog.description}
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(blog.created_at)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{blog.lecture_time} min de lectura</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Heart className="w-4 h-4 mr-2" />
                  {blog.likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {blog.comments}
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Bookmark className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg prose-invert max-w-none">
            <Image
              width={ 800 }
              height={ 800 }
              src={blog.images[0]}
              alt="Workspace de desarrollo web moderno"
              className="w-full rounded-lg"
            />

            <p className="text-foreground leading-relaxed mt-8">
              {blog.content}
            </p>

            <p className="text-foreground leading-relaxed">
              El panorama del desarrollo web está experimentando una transformación sin precedentes. Las herramientas
              que utilizamos, los frameworks que adoptamos y las metodologías que implementamos están evolucionando a
              un ritmo acelerado, impulsados por las demandas de una web cada vez más compleja y las expectativas de
              usuarios más sofisticados.
            </p>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">La Revolución de los Frameworks</h2>

            <p className="text-foreground leading-relaxed">
              React, Vue, y Angular han dominado el ecosistema durante años, pero nuevos contendientes como Svelte,
              Solid.js y Qwik están desafiando el status quo con enfoques innovadores para la reactividad y el
              rendimiento. Estos frameworks no solo prometen aplicaciones más rápidas, sino también una experiencia de
              desarrollo más intuitiva.
            </p>

            <blockquote className="border-l-4 border-primary pl-6 my-8 text-lg italic text-muted-foreground">
              &quot;La próxima generación de frameworks web no se trata solo de velocidad, sino de reimaginar cómo pensamos
              sobre la construcción de interfaces de usuario.&quot;
            </blockquote>

            <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">Inteligencia Artificial en el Desarrollo</h2>

            <p className="text-foreground leading-relaxed">
              La integración de IA en nuestro flujo de trabajo diario ya no es ciencia ficción. Desde GitHub Copilot
              hasta herramientas especializadas como v0, estamos presenciando cómo la inteligencia artificial puede
              acelerar significativamente el proceso de desarrollo, permitiendo a los desarrolladores enfocarse en
              problemas de mayor nivel.
            </p>

            <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
              Herramientas que Están Cambiando el Juego
            </h3>

            <ul className="space-y-2 text-foreground">
              <li>
                • <strong>Asistentes de código IA:</strong> Autocompletado inteligente y generación de código
              </li>
              <li>
                • <strong>Optimización automática:</strong> Herramientas que mejoran el rendimiento sin intervención
                manual
              </li>
              <li>
                • <strong>Testing inteligente:</strong> Generación automática de casos de prueba
              </li>
              <li>
                • <strong>Debugging asistido:</strong> Identificación y solución de errores con IA
              </li>
            </ul>

            <p className="text-foreground leading-relaxed mt-6">
              El futuro del desarrollo web no se trata de reemplazar a los desarrolladores, sino de empoderarlos con
              herramientas más inteligentes que les permitan crear experiencias excepcionales de manera más eficiente.
              La clave está en adaptarse y aprender a trabajar en armonía con estas nuevas tecnologías.
            </p>
          </div>

          {/* Article Footer */}
          <div className="pt-8 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Heart className="w-4 h-4 mr-2" />
                  124 me gusta
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  23 comentarios
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartir
                </Button>
              </div>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Author Info */}
          <UserInfoCardContent authorName={blog.author}/>
          

          {/* Suggested Posts */}
          <SuggestionsCard categories={blog.categories}/>

          {/* Topics */}
          <TopicsCard/>
          
        </aside>
      </div>
    </div>
  </div>
  );
}