import { injectable, singleton } from "tsyringe";
import { PostsList } from "../interfaces/post-list.model";
import { SearchPostsQuery } from "../models/post.query.model";
import { RestPostsRepo } from "../repositories/rest.posts.repo";

@injectable()
@singleton()
export class SearchPostsUseCase {
  constructor(private readonly postsRepo: RestPostsRepo) {}

  async execute(query?: SearchPostsQuery): Promise<PostsList> {
    const validatedQuery = this.validateQuery(query);

    return await this.postsRepo.searchPosts(validatedQuery);
  }

  private validateQuery(query?: SearchPostsQuery): SearchPostsQuery | undefined {
    if (!query) return undefined;

    const validatedQuery: SearchPostsQuery = {};

    // Validate status
    if (query.filters !== undefined) {
      validatedQuery.filters = query.filters;
    }

    // Validate author ID
    if (query.searchFields !== undefined) {
      validatedQuery.searchFields = query.searchFields;
    }

    // Validate and sanitize search term
    if (query.query !== undefined && query.query.trim()) {
      validatedQuery.query = query.query.trim();
    }

    return validatedQuery;
  }
}
