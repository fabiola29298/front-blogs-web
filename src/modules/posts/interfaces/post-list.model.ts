import { PaginationMeta } from "../models/paginate.model";
import { Post } from "../models/post.model";

export interface PostsList {
  readonly posts: Post[];
  readonly pagination: PaginationMeta;
}
