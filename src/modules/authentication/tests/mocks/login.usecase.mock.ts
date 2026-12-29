import { LoginUseCase } from '../../application/use-cases/login.usecase';

type LoginUseCaseContract = Pick<LoginUseCase, 'execute'>;

export const buildLoginUseCaseMock = (): jest.Mocked<LoginUseCaseContract> => ({
  execute: jest.fn(),
});
