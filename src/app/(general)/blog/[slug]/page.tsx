//src/app/(general)/blog/[slug]/page.tsx

import Image from 'next/image'; 
import { notFound } from 'next/navigation';

import { Button } from "@/src/components/ui/button"
import { CategoriesList, UserInfoCardContent, SuggestionsCard, TopicsCard, MarkdownRenderer } from "@/src/components"

import { formatDate } from "@/src/lib/utils"
import { getBlogs } from '@/src/data/blogs.data';
import { Blog } from "@/src/interfaces/blog.interface";

import { Calendar, Clock, Heart, MessageCircle, Share2, Bookmark } from "lucide-react"

interface Props {
  params: {
    slug: string;
  };
}

export default async function BlogBySlugPage( { params }: Props ) {

  const { slug } = params;
  const dataBlogs : Blog[] = await getBlogs();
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
                <span>{formatDate(blog.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{blog.readingTimeMinutes} min de lectura</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Heart className="w-4 h-4 mr-2" />
                  {blog.likesCount}
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {blog.commentsCount}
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
              src={blog.featuredImageUrl}
              alt="Workspace de desarrollo web moderno"
              className="w-full rounded-lg"
            />

            {/* Article Content */}
            <div className="my-8 text-white prose prose-lg prose-invert max-w-none">
              
                {/* Usamos el componente MarkdownRenderer para renderizar el contenido Markdown */}
                <MarkdownRenderer content={blog.content} />
              

            </div>

            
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
                  <Share2 color="#aaa" className="w-4 h-4 mr-2" />
                  <span className="text-[#aaa]">Compartir</span>
                </Button>
              </div>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Author Info */}
          <UserInfoCardContent authorName={blog.author.fullName}/>
          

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