import { FindUserByEmailUseCase } from '../../application/use-cases/find-user-by-email.usecase';

type FindUserByEmailUseCaseContract = Pick<FindUserByEmailUseCase, 'execute'>;

export const buildFindUserByEmailUseCaseMock =
  (): jest.Mocked<FindUserByEmailUseCaseContract> => ({
    execute: jest.fn(),
  });
