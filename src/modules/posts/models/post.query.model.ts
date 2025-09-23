import { PostStatus } from "./post-status.enum";

export interface PostsListQuery {
  page?: number;
  limit?: number;
  status?: PostStatus;
  authorId?: number;
  searchTerm?: string;
}
