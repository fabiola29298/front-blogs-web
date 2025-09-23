import { injectable, singleton } from "tsyringe";
import { PostRepositoryInterface } from "../interfaces/posts.repository.interface";
import { httpClient as http } from "@/src/services/http";
import { PostsListQuery, SearchPostsQuery } from "../models/post.query.model";
import { PostsList } from "../interfaces/post-list.model";
import { PostMapper } from "../mappers/post.mapper";
import { Response } from "../dtos/paginated.dto";
import { Post } from "../models/post.model";
import { PostDto } from "../dtos/post.dto";

@injectable()
@singleton()
export class RestPostsRepo implements PostRepositoryInterface {
  private readonly baseUrl = "/api/v1/posts";

  async getPostsList(query?: PostsListQuery): Promise<PostsList> {
    try {
      const response = await http.get<Response<PostDto>>(this.baseUrl, query);

      if (!response.success) {
        throw new Error("Failed to fetch posts list");
      }

      return {
        posts: response.data.map(PostMapper.mapPostFromDto),
        pagination: PostMapper.mapPaginationFromDto(response.meta),
      };
    } catch (error) {
      console.error("Error fetching posts list:", error);
      throw new Error("Unable to fetch posts list. Please try again later.");
    }
  }

  async searchPosts(query?: SearchPostsQuery): Promise<PostsList> {
    try {
      const response = await http.get<Response<PostDto>>(this.baseUrl, query);

      if (!response.success) {
        throw new Error("Failed to fetch posts list");
      }

      return {
        posts: response.data.map(PostMapper.mapPostFromDto),
        pagination: PostMapper.mapPaginationFromDto(response.meta),
      };
    } catch (error) {
      console.error("Error fetching posts list:", error);
      throw new Error("Unable to fetch posts list. Please try again later.");
    }
  }

  async getPostById(id: number): Promise<Post | null> {
    try {
      const response = await http.get<{
        success: boolean;
        data: PostDto;
      }>(`${this.baseUrl}/${id}`);

      if (!response.success) {
        return null;
      }

      return PostMapper.mapPostFromDto(response.data);
    } catch (error) {
      console.error(`Error fetching post with ID ${id}:`, error);
      return null;
    }
  }

  async deletePost(id: number): Promise<void> {
    try {
      const response = await http.delete<{
        success: boolean;
      }>(`${this.baseUrl}/${id}`);

      if (!response.success) {
        throw new Error("Failed to delete post");
      }
    } catch (error) {
      console.error(`Error deleting post with ID ${id}:`, error);
      throw new Error("Unable to delete post. Please try again later.");
    }
  }
}
