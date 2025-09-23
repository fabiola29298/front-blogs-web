import { User } from "../../users/models/user.model";
import { PostStatus } from "./post-status.enum";

export interface Post {
  readonly id: number;
  readonly title: string;
  readonly slug: string;
  readonly content: string;
  readonly excerpt: string; // Derived from content
  readonly featuredImageUrl: string;
  readonly status: PostStatus;
  readonly author: User;
  readonly createdAt?: Date;
  readonly updatedAt?: Date;
  readonly readingTime: number; // Calculated reading time in minutes
}
