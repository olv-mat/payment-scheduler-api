import { UpdateUserInput } from '../../domain/types/update-user-input.type';

export const buildUpdateUserInput = (
  override?: Partial<UpdateUserInput>,
): UpdateUserInput => ({
  ...override,
});
