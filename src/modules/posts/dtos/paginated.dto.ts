import { PaginationMetaDto } from "./paginate.meta.dto";

export interface Response<T> {
  success: boolean;
  data: T[];
  meta: PaginationMetaDto;
  timestamp?: string;
  path?: string;
}
