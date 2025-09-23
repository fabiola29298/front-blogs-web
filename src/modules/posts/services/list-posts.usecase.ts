import { injectable, singleton } from "tsyringe";
import { PostsList } from "../interfaces/post-list.model";
import { PostsListQuery } from "../models/post.query.model";
import { RestPostsRepo } from "../repositories/rest.posts.repo";

@injectable()
@singleton()
export class ListPostsUseCase {
  constructor(private readonly postsRepo: RestPostsRepo) {}

  async execute(query?: PostsListQuery): Promise<PostsList> {
    const validatedQuery = this.validateQuery(query);

    return await this.postsRepo.getPostsList(validatedQuery);
  }

  private validateQuery(query?: PostsListQuery): PostsListQuery | undefined {
    if (!query) return undefined;

    const validatedQuery: PostsListQuery = {};

    // Validate page number
    if (query.page !== undefined) {
      validatedQuery.page = Math.max(1, Math.floor(query.page));
    }

    // Validate limit with reasonable bounds
    if (query.limit !== undefined) {
      validatedQuery.limit = Math.min(
        100,
        Math.max(1, Math.floor(query.limit))
      );
    }

    // Validate status
    if (query.status !== undefined) {
      validatedQuery.status = query.status;
    }

    // Validate author ID
    if (query.authorId !== undefined) {
      validatedQuery.authorId = Math.max(1, Math.floor(query.authorId));
    }

    // Validate and sanitize search term
    if (query.searchTerm !== undefined && query.searchTerm.trim()) {
      validatedQuery.searchTerm = query.searchTerm.trim();
    }

    return validatedQuery;
  }
}
