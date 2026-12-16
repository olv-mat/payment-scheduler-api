import { CreateUserInput } from '../../domain/types/create-user-input.type';

export const buildCreateUserInput = (
  override?: Partial<CreateUserInput>,
): CreateUserInput => ({
  name: 'John Doe',
  email: 'john.doe@test.com',
  password: '@JohnDoe123',
  ...override,
});
