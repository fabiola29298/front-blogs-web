import moment from "moment";
import { UserMapper } from "../../users/mappers/user.mapper";
import { PaginationMetaDto } from "../dtos/paginate.meta.dto";
import { PostDto } from "../dtos/post.dto";
import { PaginationMeta } from "../models/paginate.model";
import { PostStatus } from "../models/post-status.enum";
import { Post } from "../models/post.model";

export class PostMapper {
  /**
   * Maps PostDto to Post domain model
   */
  static mapPostFromDto(dto: PostDto): Post {
    return {
      id: dto.id,
      title: dto.title,
      slug: dto.slug,
      content: dto.content,
      featuredImageUrl: dto.featuredImageUrl,
      status: dto.status as PostStatus,
      author: UserMapper.fromDto(dto.author),
      readingTimeMinutes: dto.readingTimeMinutes,
      categories: [],
      createdAt: moment(dto.createdAt),
      updatedAt: moment(dto.createdAt)
    };
  }

  /**
   * Maps PaginationMetaDto to PaginationMeta domain model
   */
  static mapPaginationFromDto(dto: PaginationMetaDto): PaginationMeta {
    return {
      total: dto.total,
      currentPage: dto.page,
      itemsPerPage: dto.limit,
      totalPages: dto.totalPages,
      hasNextPage: dto.hasNextPage,
      hasPreviousPage: dto.hasPreviousPage,
    };
  }
}
