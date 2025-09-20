//src/interfaces/blog.interface.ts
export interface Blog {
  id: string;
  title: string;
  slug: string;
  description: string;
  images: string[];
  content: string; 
  categories: string[];
  category_slugs: string[];
  author: string; 
  status: Status;
  likes: number;
  comments: number;
  lecture_time: number;

  created_at: Date;
  updated_at: Date;
}

export type Status = 'Publico'|'Borrador'|'Archivado';