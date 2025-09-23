import { UserDto } from "../../users/dtos/user.dto";

export interface PostDto {
  id: number;
  title: string;
  slug: string;
  content: string;
  featuredImageUrl: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  author: UserDto;
  readingTimeMinutes: number;
  createdAt: string;
  updatedAt: string;
}
