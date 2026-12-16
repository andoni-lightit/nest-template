export interface PaginationMeta {
  lastPage: number;
  perPage: number;
  total: number;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface PaginatedData<T> {
  data: T;
  meta: PaginationMeta;
}
