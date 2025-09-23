import { container } from "tsyringe";
import { useQuery } from "@tanstack/react-query";
import { ListPostsUseCase } from "../services/list-posts.usecase";
import { PostsList } from "../interfaces/post-list.model";

export function useListPosts(page: number = 1, limit: number = 10) {
  const listPostsUseCase = container.resolve(ListPostsUseCase);

  return useQuery<PostsList, Error>({
    queryKey: ["posts", page, limit],
    queryFn: () => listPostsUseCase.execute({ page, limit }),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
