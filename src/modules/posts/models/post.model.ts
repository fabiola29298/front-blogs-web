import { Moment } from "moment";
import { User } from "../../users/models/user.model";
import { PostStatus } from "./post-status.enum";

export interface Post {
  readonly id: number;
  readonly title: string;
  readonly slug: string;
  readonly content: string;
  readonly featuredImageUrl: string;
  readonly status: PostStatus;
  readonly author: User;
  readingTimeMinutes: number;
  categories: string[];
  readonly createdAt?: Moment;
  readonly updatedAt?: Moment;
}
