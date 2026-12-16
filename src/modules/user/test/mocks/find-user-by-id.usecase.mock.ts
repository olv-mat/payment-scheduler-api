import { FindUserByIdUseCase } from '../../application/use-cases/find-user-by-id.usecase';

type FindUserByIdUseCaseContract = Pick<FindUserByIdUseCase, 'execute'>;

export const buildFindUserByIdUseCaseMock =
  (): jest.Mocked<FindUserByIdUseCaseContract> => ({
    execute: jest.fn(),
  });
