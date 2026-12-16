import { UpdateUserUseCase } from '../../application/use-cases/update-user.usecase';

type UpdateUserUseCaseContract = Pick<UpdateUserUseCase, 'execute'>;

export const buildUpdateUserUseCaseMock =
  (): jest.Mocked<UpdateUserUseCaseContract> => ({
    execute: jest.fn(),
  });
