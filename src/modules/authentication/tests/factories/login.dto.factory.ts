import { LoginDto } from '../../presentation/dtos/login.dto';

export const buildLoginDto = (
  override?: Partial<Record<keyof LoginDto, unknown>>,
): LoginDto => {
  return Object.assign(new LoginDto(), {
    email: 'john.doe@test.com',
    password: '@JohnDoe123',
    ...override,
  });
};
