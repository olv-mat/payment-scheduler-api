import { FindAllUsersUseCase } from '../../application/use-cases/find-all-users.usecase';

type FindAllUsersUseCaseContract = Pick<FindAllUsersUseCase, 'execute'>;

export const buildFindAllUsersUseCaseMock =
  (): jest.Mocked<FindAllUsersUseCaseContract> => ({
    execute: jest.fn(),
  });
