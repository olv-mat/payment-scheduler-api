import { RegisterUseCase } from '../../application/use-cases/register.usecase';

type RegisterUseCaseContract = Pick<RegisterUseCase, 'execute'>;

export const buildRegisterUseCaseMock =
  (): jest.Mocked<RegisterUseCaseContract> => ({
    execute: jest.fn(),
  });
