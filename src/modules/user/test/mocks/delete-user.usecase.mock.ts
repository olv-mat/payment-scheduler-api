import { DeleteUserUseCase } from '../../application/use-cases/delete-user.usecase';

type DeleteUserUseCaseContract = Pick<DeleteUserUseCase, 'execute'>;

export const buildDeleteUserUseCaseMock =
  (): jest.Mocked<DeleteUserUseCaseContract> => ({
    execute: jest.fn(),
  });
