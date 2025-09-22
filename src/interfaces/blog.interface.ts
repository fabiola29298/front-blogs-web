//src/interfaces/blog.interface.ts
export interface Blog {
  id: string; 
  title: string;
  slug: string;
  content: string;
  featuredImageUrl: string;
  status: string;
  author: Author; 
  categories: string[];
  viewsCount: number;
  likesCount: number;
  commentsCount: number;
  allowComments: boolean;
  readingTimeMinutes: number; 
  createdAt: string; 
  updatedAt: string; 
  description: string; 
}

export type Status = 'Publico'|'Borrador'|'Archivado';

export interface Author {
  id: number;
  username: string;
  fullName: string;
  avatarUrl: string;
}

export interface ApiResponse {
  success: boolean;
  data: Blog[];
  meta: {
    total: number;
    page: number; 
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
  timestamp: string;
  path: string;
}