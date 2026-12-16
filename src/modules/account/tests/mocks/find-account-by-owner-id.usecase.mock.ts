import { FindAccountByOwnerIdUseCase } from '../../application/use-cases/find-account-by-owner-id.usecase';

type FindAccountByOwnerIdUseCaseContract = Pick<
  FindAccountByOwnerIdUseCase,
  'execute'
>;

export const buildFindAccountByOwnerIdUseCaseMock =
  (): jest.Mocked<FindAccountByOwnerIdUseCaseContract> => ({
    execute: jest.fn(),
  });
