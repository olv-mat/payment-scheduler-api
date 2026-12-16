import { buildPaginationQueryInput } from 'src/shared/tests/factories/pagination-query-input.type.factory';
import { UserQueryInput } from '../../domain/types/user-query-input.type';

export const buildUserQueryInput = (
  override?: Partial<UserQueryInput>,
): UserQueryInput => ({
  ...buildPaginationQueryInput(),
  ...override,
});
