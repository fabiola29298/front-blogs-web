import { PostStatus } from "./post-status.enum";

export interface PostsListQuery {
  page?: number;
  limit?: number;
  status?: PostStatus;
  authorId?: number;
  searchTerm?: string;
}

export interface SearchPostsQuery {
  query?: string;
  searchFields?: string[];
  filters?: string[];
}

