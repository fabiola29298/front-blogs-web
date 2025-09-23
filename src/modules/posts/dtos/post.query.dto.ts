export interface PostQueryDto {
  page?: number;
  limit?: number;
  status?: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  authorId?: number;
  search?: string;
}
