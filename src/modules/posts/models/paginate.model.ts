export interface PaginationMeta {
  readonly total: number;
  readonly currentPage: number;
  readonly itemsPerPage: number;
  readonly totalPages: number;
  readonly hasNextPage: boolean;
  readonly hasPreviousPage: boolean;
}
