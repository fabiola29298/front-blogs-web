import { Post } from "../models/post.model";
import { PostsListQuery } from "../models/post.query.model";
import { PostsList } from "./post-list.model";

export interface PostRepositoryInterface {
  getPostsList(query?: PostsListQuery): Promise<PostsList>;

  getPostById(id: number): Promise<Post | null>;

  deletePost(id: number): Promise<void>;
}
