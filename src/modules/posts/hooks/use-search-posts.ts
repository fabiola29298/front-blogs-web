import { useQuery } from "@tanstack/react-query";
import { container } from "tsyringe";
import { PostsList } from "../interfaces/post-list.model";
import { SearchPostsUseCase } from "../services/search-posts.usecase";

export function useSearchPosts(
  searchTerm: string,
  page: number = 1,
  limit: number = 10
) {
  const searchPostsUseCase = container.resolve(SearchPostsUseCase);

  return useQuery<PostsList, Error>({
    queryKey: ["posts", "search", searchTerm, page, limit],
    queryFn: () => {
      return searchPostsUseCase.execute({
        query: searchTerm,
      });
    },
    enabled: searchTerm.length > 0, // Only run if there's a search term
    staleTime: 5 * 60 * 1000,
  });
}
