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
    const readingTime = this.calculateReadingTime(dto.content);
    const excerpt = this.generateExcerpt(dto.content);

    return {
      id: dto.id,
      title: dto.title,
      slug: dto.slug,
      content: dto.content,
      excerpt,
      featuredImageUrl: dto.featuredImageUrl,
      status: dto.status as PostStatus,
      author: UserMapper.fromDto(dto.author),
      readingTime,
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

  /**
   * Generates excerpt from post content
   */
  private static generateExcerpt(
    content: string,
    maxLength: number = 150
  ): string {
    // Remove HTML tags if any and get plain text
    const plainText = content.replace(/<[^>]*>/g, "");

    if (plainText.length <= maxLength) {
      return plainText;
    }

    // Find last complete word within limit
    const truncated = plainText.substring(0, maxLength);
    const lastSpaceIndex = truncated.lastIndexOf(" ");

    return lastSpaceIndex > 0
      ? truncated.substring(0, lastSpaceIndex) + "..."
      : truncated + "...";
  }

  /**
   * Calculates estimated reading time in minutes
   */
  private static calculateReadingTime(content: string): number {
    const WORDS_PER_MINUTE = 200; // Average reading speed
    const plainText = content.replace(/<[^>]*>/g, "");
    const wordCount = plainText
      .split(/\s+/)
      .filter((word) => word.length > 0).length;

    return Math.ceil(wordCount / WORDS_PER_MINUTE);
  }
}
