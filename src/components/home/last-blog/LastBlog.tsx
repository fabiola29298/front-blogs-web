"use client";

import Link from "next/link";
import { formatDate } from "@/src/lib/utils";
import { Calendar, User } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { useListPosts } from "@/src/modules/posts/hooks/use-list-posts";

export const Spinner = ({ className = 'h-4 w-4 border-2' }) => (
  <span className={`inline-block animate-spin rounded-full border-current border-t-transparent ${className}`} />
);

export const LastBlog = () => {
  const { data, isLoading } = useListPosts();
  const topBlogs = data?.posts.slice(0, 6) || [];

  if (isLoading) {
    return (
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <Calendar className="w-6 h-6 text-purple-400 mr-3" />
          <h3 className="text-3xl font-bold text-white">Últimos Blogs</h3>
        </div>

        <p className="text-gray-400 text-center">
          <Spinner />
        </p>
      </section>
    );
  }

  if (topBlogs.length === 0) {
    return (
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <Calendar className="w-6 h-6 text-purple-400 mr-3" />
          <h3 className="text-3xl font-bold text-white">Últimos Blogs</h3>
        </div>
        <p className="text-gray-400 text-center">
          No se pudieron cargar los blogs o no hay blogs disponibles.
        </p>
      </section>
    );
  }

  return (
    <section className="mb-16">
      <div className="flex items-center mb-8">
        <Calendar className="w-6 h-6 text-purple-400 mr-3" />
        <h3 className="text-3xl font-bold text-white">Últimos Blogs</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topBlogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${blog.slug}`} passHref>
            <Card className="bg-gray-800/50 border-gray-700 hover:bg-gray-800/70 transition-colors">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge
                    variant="secondary"
                    className="bg-purple-600/20 text-purple-300 border-purple-600/30"
                  >
                    {blog.categories.length > 0
                      ? blog.categories[0]
                      : "General"}
                  </Badge>
                  <span className="text-sm text-gray-400">
                    {blog.readingTimeMinutes} min
                  </span>
                </div>
                <CardTitle className="text-white hover:text-purple-300 transition-colors cursor-pointer">
                  {blog.title}
                </CardTitle>
                <CardDescription className="text-gray-300">
                  {blog.content.slice(0, 100)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-gray-400">
                  <User className="w-4 h-4 mr-2" />

                  <span className="mr-4">{blog.author.name}</span>
                  <Calendar className="w-4 h-4 mr-2" />

                  <span>{blog.createdAt?.startOf('hour').fromNow()}</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};
