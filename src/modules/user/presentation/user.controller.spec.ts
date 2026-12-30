import { FindAccountByOwnerIdUseCase } from 'src/modules/account/application/use-cases/find-account-by-owner-id.usecase';
import { AccountNotFoundError } from 'src/modules/account/domain/errors/account-not-found.error';
import { buildAccountEntity } from 'src/modules/account/tests/factories/account.entity.factory';
import { buildFindAccountByOwnerIdUseCaseMock } from 'src/modules/account/tests/mocks/find-account-by-owner-id.usecase.mock';
import { buildAccessTokenPayload } from 'src/modules/authentication/tests/factories/access-token-payload.type.factory';
import { DefaultResponseDto } from 'src/shared/presentation/dtos/default-response.dto';
import { PaginatedResponseDto } from 'src/shared/presentation/dtos/paginated-response.dto';
import { buildIdDto } from 'src/shared/tests/factories/id.dto.factory';
import { DeleteUserUseCase } from '../application/use-cases/delete-user.usecase';
import { FindAllUsersUseCase } from '../application/use-cases/find-all-users.usecase';
import { FindUserByIdUseCase } from '../application/use-cases/find-user-by-id.usecase';
import { UpdateUserUseCase } from '../application/use-cases/update-user.usecase';
import { EmailAlreadyInUseError } from '../domain/errors/email-already-in-use.error';
import { UserNotFoundError } from '../domain/errors/user-not-found.error';
import { buildUpdateUserDto } from '../test/factories/update-user.dto.factory';
import { buildUserQueryDto } from '../test/factories/user-query.dto.factory';
import { buildUserEntity } from '../test/factories/user.entity.factory';
import { buildDeleteUserUseCaseMock } from '../test/mocks/delete-user.usecase.mock';
import { buildFindAllUsersUseCaseMock } from '../test/mocks/find-all-users.usecase.mock';
import { buildFindUserByIdUseCaseMock } from '../test/mocks/find-user-by-id.usecase.mock';
import { buildUpdateUserUseCaseMock } from '../test/mocks/update-user.usecase.mock';
import { UserWithAccountResponseDto } from './dtos/user-with-account-response.dto';
import { UserController } from './user.controller';

describe('UserController', () => {
  let userController: UserController;
  const findUserByIdUseCaseMock = buildFindUserByIdUseCaseMock();
  const findAccountByOwnerIdUseCaseMock =
    buildFindAccountByOwnerIdUseCaseMock();
  const updateUserUseCaseMock = buildUpdateUserUseCaseMock();
  const deleteUserUseCaseMock = buildDeleteUserUseCaseMock();
  const findAllUsersUseCaseMock = buildFindAllUsersUseCaseMock();

  beforeEach(() => {
    jest.resetAllMocks();
    userController = new UserController(
      findUserByIdUseCaseMock as unknown as FindUserByIdUseCase,
      findAccountByOwnerIdUseCaseMock as unknown as FindAccountByOwnerIdUseCase,
      updateUserUseCaseMock as unknown as UpdateUserUseCase,
      deleteUserUseCaseMock as unknown as DeleteUserUseCase,
      findAllUsersUseCaseMock as unknown as FindAllUsersUseCase,
    );
  });

  describe('find', () => {
    it('should return a UserWithAccountResponseDto', async () => {
      const accessToken = buildAccessTokenPayload();
      const userEntity = buildUserEntity();
      const accountEntity = buildAccountEntity();
      const { sub } = accessToken;
      const { id } = userEntity;
      findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
      findAccountByOwnerIdUseCaseMock.execute.mockResolvedValue(accountEntity);
      const response = await userController.find(accessToken);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(sub);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(id);
      expect(response).toBeInstanceOf(UserWithAccountResponseDto);
    });

    it('should propagate UserNotFoundError without fetching the account', async () => {
      const accessToken = buildAccessTokenPayload();
      const { sub } = accessToken;
      findUserByIdUseCaseMock.execute.mockRejectedValue(
        new UserNotFoundError(),
      );
      await expect(userController.find(accessToken)).rejects.toThrow(
        UserNotFoundError,
      );
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(sub);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledTimes(0);
      expect(findAccountByOwnerIdUseCaseMock.execute).not.toHaveBeenCalled();
    });

    it('should propagate AccountNotFoundError', async () => {
      const accessToken = buildAccessTokenPayload();
      const userEntity = buildUserEntity();
      const { sub } = accessToken;
      const { id } = userEntity;
      findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
      findAccountByOwnerIdUseCaseMock.execute.mockRejectedValue(
        new AccountNotFoundError(),
      );
      await expect(userController.find(accessToken)).rejects.toThrow(
        AccountNotFoundError,
      );
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(sub);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('should return a DefaultResponseDto with a success message', async () => {
      const accessToken = buildAccessTokenPayload();
      const dto = buildUpdateUserDto();
      const { sub } = accessToken;
      const response = await userController.update(accessToken, dto);
      expect(updateUserUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(updateUserUseCaseMock.execute).toHaveBeenCalledWith(sub, dto);
      expect(response).toBeInstanceOf(DefaultResponseDto);
      expect(response.message).toBe('User updated successfully');
    });

    it('should propagate UserNotFoundError', async () => {
      const accessToken = buildAccessTokenPayload();
      const dto = buildUpdateUserDto();
      const { sub } = accessToken;
      updateUserUseCaseMock.execute.mockRejectedValue(new UserNotFoundError());
      await expect(userController.update(accessToken, dto)).rejects.toThrow(
        UserNotFoundError,
      );
      expect(updateUserUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(updateUserUseCaseMock.execute).toHaveBeenCalledWith(sub, dto);
    });

    it('should propagate EmailAlreadyInUseError', async () => {
      const accessToken = buildAccessTokenPayload();
      const dto = buildUpdateUserDto();
      const { sub } = accessToken;
      updateUserUseCaseMock.execute.mockRejectedValue(
        new EmailAlreadyInUseError(),
      );
      await expect(userController.update(accessToken, dto)).rejects.toThrow(
        EmailAlreadyInUseError,
      );
      expect(updateUserUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(updateUserUseCaseMock.execute).toHaveBeenCalledWith(sub, dto);
    });
  });

  describe('delete', () => {
    it('should return a DefaultResponseDto with a success message', async () => {
      const accessToken = buildAccessTokenPayload();
      const { sub } = accessToken;
      const response = await userController.delete(accessToken);
      expect(deleteUserUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(deleteUserUseCaseMock.execute).toHaveBeenCalledWith(sub);
      expect(response).toBeInstanceOf(DefaultResponseDto);
      expect(response.message).toBe('User deleted successfully');
    });

    it('should propagate UserNotFoundError', async () => {
      const accessToken = buildAccessTokenPayload();
      const { sub } = accessToken;
      deleteUserUseCaseMock.execute.mockRejectedValue(new UserNotFoundError());
      await expect(userController.delete(accessToken)).rejects.toThrow(
        UserNotFoundError,
      );
      expect(deleteUserUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(deleteUserUseCaseMock.execute).toHaveBeenCalledWith(sub);
    });
  });

  describe('findAll', () => {
    it('should return a PaginatedResponseDto', async () => {
      const dto = buildUserQueryDto({ offset: 0, limit: 10 });
      findAllUsersUseCaseMock.execute.mockResolvedValue([
        [buildUserEntity()],
        1,
      ]);
      const response = await userController.findAll(dto);
      expect(findAllUsersUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findAllUsersUseCaseMock.execute).toHaveBeenCalledWith(dto);
      expect(response).toBeInstanceOf(PaginatedResponseDto);
    });
  });

  describe('findOne', () => {
    it('should return a UserWithAccountResponseDto', async () => {
      const dto = buildIdDto();
      const userEntity = buildUserEntity();
      const accountEntity = buildAccountEntity();
      const { id } = userEntity;
      findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
      findAccountByOwnerIdUseCaseMock.execute.mockResolvedValue(accountEntity);
      const response = await userController.findOne(dto);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(dto.id);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(id);
      expect(response).toBeInstanceOf(UserWithAccountResponseDto);
    });

    it('should propagate UserNotFoundError without fetching the account', async () => {
      const dto = buildIdDto();
      findUserByIdUseCaseMock.execute.mockRejectedValue(
        new UserNotFoundError(),
      );
      await expect(userController.findOne(dto)).rejects.toThrow(
        UserNotFoundError,
      );
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(dto.id);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledTimes(0);
      expect(findAccountByOwnerIdUseCaseMock.execute).not.toHaveBeenCalled();
    });

    it('should propagate AccountNotFoundError without fetching the account', async () => {
      const dto = buildIdDto();
      const userEntity = buildUserEntity();
      const { id } = userEntity;
      findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
      findAccountByOwnerIdUseCaseMock.execute.mockRejectedValue(
        new AccountNotFoundError(),
      );
      await expect(userController.findOne(dto)).rejects.toThrow(
        AccountNotFoundError,
      );
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(dto.id);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledTimes(1);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(id);
    });
  });
});
