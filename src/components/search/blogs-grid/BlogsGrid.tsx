"use client" 

import Image from "next/image";
 
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
  
import { Blog } from "@/src/interfaces/blog.interface";
import { FooterBlogsCard } from "./FooterBlogsCard";

import { CircleUser } from 'lucide-react';
import { Post } from "@/src/modules/posts/models/post.model";

interface BlogsGridProps {
  blogs: Post[]; // Recibe los blogs filtrados como prop
  loading: boolean;
}

export const BlogsGrid: React.FC<BlogsGridProps> = ({ blogs })  => {
   
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6"> 
       
      {blogs.map((blog) => (
        <a key={blog.id}  href={`/blog/${blog.slug}`}>
          <Card key={blog.id} className="h-80 gap-3 border-none shadow-lg rounded-lg overflow-hidden bg-purple hover:shadow-2xl transition-shadow duration-300 pt-0">
              <div className="relative overflow-hidden bg-gray-300">
                <Image
                  width={ 800 }
                  height={ 800 }
                  src={blog.featuredImageUrl || "https://via.placeholder.com/600x400"}
                  alt={blog.title}
                  className="w-full h-full object-cover"
                />
              </div>
            <CardHeader className="">
           
              <CardTitle className="text-sm font-bold text-white">{blog.title}</CardTitle>
              <CardDescription className="text-xs text-gray-100">{blog.content.slice(0, 50)}...</CardDescription>
            </CardHeader>

            <CardContent className="">
           
              <p className="text-sm text-[#aaa] flex flex-row"><CircleUser size={18} className="mr-2"/>Autor: {blog.author.username}</p>
            </CardContent>
            <CardFooter>
              <FooterBlogsCard likes={2} comments={4}/>
            </CardFooter>
          </Card>
        </a>
      ))}
    </div>
  );
}