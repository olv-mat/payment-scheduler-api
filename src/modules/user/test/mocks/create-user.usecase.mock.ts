import { CreateUserUseCase } from '../../application/use-cases/create-user.usecase';

type CreateUserUseCaseContract = Pick<CreateUserUseCase, 'execute'>;

export const buildCreateUserUseCaseMock =
  (): jest.Mocked<CreateUserUseCaseContract> => ({
    execute: jest.fn(),
  });
