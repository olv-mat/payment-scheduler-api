import { EmailAlreadyInUseError } from 'src/modules/user/domain/errors/email-already-in-use.error';
import { buildCreateUserDto } from 'src/modules/user/test/factories/create-user.dto.factory';
import { LoginUseCase } from '../application/use-cases/login.usecase';
import { RegisterUseCase } from '../application/use-cases/register.usecase';
import { InvalidCredentialsError } from '../domain/errors/invalid-credentials.error';
import { buildAuthenticationResult } from '../tests/factories/authentication-result.type.factory';
import { buildLoginDto } from '../tests/factories/login.dto.factory';
import { buildLoginUseCaseMock } from '../tests/mocks/login.usecase.mock';
import { buildRegisterUseCaseMock } from '../tests/mocks/register.usecase.mock';
import { AuthenticationController } from './authentication.controller';
import { AuthenticationResponseDto } from './dtos/authentication-response.dto';

describe('AuthenticationController', () => {
  let authenticationController: AuthenticationController;
  const registerUseCaseMock = buildRegisterUseCaseMock();
  const loginUseCaseMock = buildLoginUseCaseMock();

  beforeEach(() => {
    jest.resetAllMocks();
    authenticationController = new AuthenticationController(
      registerUseCaseMock as unknown as RegisterUseCase,
      loginUseCaseMock as unknown as LoginUseCase,
    );
  });

  describe('register', () => {
    it('should return a AuthenticationResponseDto', async () => {
      const dto = buildCreateUserDto();
      const authenticationResult = buildAuthenticationResult();
      registerUseCaseMock.execute.mockResolvedValue(authenticationResult);
      const response = await authenticationController.register(dto);
      expect(registerUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(registerUseCaseMock.execute).toHaveBeenCalledWith(dto);
      expect(response).toBeInstanceOf(AuthenticationResponseDto);
    });

    it('should propagate EmailAlreadyInUseError', async () => {
      const dto = buildCreateUserDto();
      registerUseCaseMock.execute.mockRejectedValue(
        new EmailAlreadyInUseError(),
      );
      await expect(authenticationController.register(dto)).rejects.toThrow(
        EmailAlreadyInUseError,
      );
      expect(registerUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(registerUseCaseMock.execute).toHaveBeenCalledWith(dto);
    });
  });

  describe('login', () => {
    it('should return a AuthenticationResponseDto', async () => {
      const dto = buildLoginDto();
      const authenticationResult = buildAuthenticationResult();
      loginUseCaseMock.execute.mockResolvedValue(authenticationResult);
      const response = await authenticationController.login(dto);
      expect(loginUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(loginUseCaseMock.execute).toHaveBeenCalledWith(dto);
      expect(response).toBeInstanceOf(AuthenticationResponseDto);
    });

    it('should propagate InvalidCredentialsError', async () => {
      const dto = buildLoginDto();
      loginUseCaseMock.execute.mockRejectedValue(new InvalidCredentialsError());
      await expect(authenticationController.login(dto)).rejects.toThrow(
        InvalidCredentialsError,
      );
      expect(loginUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(loginUseCaseMock.execute).toHaveBeenCalledWith(dto);
    });
  });
});
