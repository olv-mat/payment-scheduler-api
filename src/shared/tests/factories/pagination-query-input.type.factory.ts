import { PaginationQueryInput } from 'src/shared/domain/types/pagination-query-input.type';

export const buildPaginationQueryInput = (
  override?: Partial<PaginationQueryInput>,
): PaginationQueryInput => ({
  offset: 0,
  limit: 10,
  ...override,
});
