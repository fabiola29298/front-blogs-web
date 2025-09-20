import { Calendar, User } from "lucide-react" 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Badge } from "@/src/components/ui/badge" 
import Link from 'next/link';
import { getBlogs } from "@/src/data/blogs.data"; 
import { Blog } from "@/src/interfaces/blog.interface";
import { formatDate } from "@/src/lib/utils"

export const LastBlog = () => {
    const blogs: Blog[] = getBlogs(); 
    const topBlogs = blogs.slice(0, 4);

    return (
    <section className="mb-16">
      <div className="flex items-center mb-8">
        <Calendar className="w-6 h-6 text-purple-400 mr-3" />
        <h3 className="text-3xl font-bold text-white">Últimos Blogs</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topBlogs.map((blog) => (
          <Link key={blog.id} 
            href={`/blog/${blog.slug}`}
          >
              <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-colors">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-purple-600/20 text-purple-300 border-purple-600/30">
                      {blog.categories[0]}
                    </Badge>
                    <span className="text-sm text-gray-400">{blog.lecture_time} min</span>
                  </div>
                  <CardTitle className="text-white hover:text-purple-300 transition-colors cursor-pointer">
                    {blog.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300">{blog.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-gray-400">
                    <User className="w-4 h-4 mr-2" />
                    <span className="mr-4">{blog.author}</span>
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{formatDate(blog.created_at)}</span>
                  </div>
                </CardContent>
              </Card>
        </Link>
        ))}
      </div>
    </section>
      
    )
}