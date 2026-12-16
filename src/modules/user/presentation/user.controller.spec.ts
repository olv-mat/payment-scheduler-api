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
    it('should return a UserWithAccountResponseDto with the current user and their account', async () => {
      const accessToken = buildAccessTokenPayload();
      const userEntity = buildUserEntity();
      const accountEntity = buildAccountEntity();
      findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
      findAccountByOwnerIdUseCaseMock.execute.mockResolvedValue(accountEntity);
      const response = await userController.find(accessToken);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(
        accessToken.sub,
      );
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(
        userEntity.id,
      );
      expect(response).toBeInstanceOf(UserWithAccountResponseDto);
    });

    it.each([new UserNotFoundError()])(
      'should propagate $name from FindUserByIdUseCase without fetching the account',
      async (error) => {
        const accessToken = buildAccessTokenPayload();
        findUserByIdUseCaseMock.execute.mockRejectedValue(error);
        await expect(userController.find(accessToken)).rejects.toThrow(error);
        expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(
          accessToken.sub,
        );
        expect(findAccountByOwnerIdUseCaseMock.execute).not.toHaveBeenCalled();
      },
    );

    it.each([new AccountNotFoundError()])(
      'should propagate $name from FindAccountByOwnerIdUseCase',
      async (error) => {
        const accessToken = buildAccessTokenPayload();
        const userEntity = buildUserEntity();
        findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
        findAccountByOwnerIdUseCaseMock.execute.mockRejectedValue(error);
        await expect(userController.find(accessToken)).rejects.toThrow(error);
        expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(
          accessToken.sub,
        );
        expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(
          userEntity.id,
        );
      },
    );
  });

  describe('update', () => {
    it('should return a DefaultResponseDto with a success message', async () => {
      const accessToken = buildAccessTokenPayload();
      const dto = buildUpdateUserDto();
      const response = await userController.update(accessToken, dto);
      expect(updateUserUseCaseMock.execute).toHaveBeenCalledWith(
        accessToken.sub,
        dto,
      );
      expect(response).toBeInstanceOf(DefaultResponseDto);
      expect(response.message).toBe('User updated successfully');
    });

    it.each([new UserNotFoundError(), new EmailAlreadyInUseError()])(
      'should propagate $name from UpdateUserUseCase',
      async (error) => {
        const accessToken = buildAccessTokenPayload();
        const dto = buildUpdateUserDto();
        updateUserUseCaseMock.execute.mockRejectedValue(error);
        await expect(userController.update(accessToken, dto)).rejects.toThrow(
          error,
        );
        expect(updateUserUseCaseMock.execute).toHaveBeenCalledWith(
          accessToken.sub,
          dto,
        );
      },
    );
  });

  describe('delete', () => {
    it('should return a DefaultResponseDto with a success message', async () => {
      const accessToken = buildAccessTokenPayload();
      const response = await userController.delete(accessToken);
      expect(deleteUserUseCaseMock.execute).toHaveBeenCalledWith(
        accessToken.sub,
      );
      expect(response).toBeInstanceOf(DefaultResponseDto);
      expect(response.message).toBe('User deleted successfully');
    });

    it.each([new UserNotFoundError()])(
      'should propagate $name from DeleteUserUseCase',
      async (error) => {
        const accessToken = buildAccessTokenPayload();
        deleteUserUseCaseMock.execute.mockRejectedValue(error);
        await expect(userController.delete(accessToken)).rejects.toThrow(error);
        expect(deleteUserUseCaseMock.execute).toHaveBeenCalledWith(
          accessToken.sub,
        );
      },
    );
  });

  describe('findAll', () => {
    it('should return a PaginatedResponseDto with the users returned by the use case', async () => {
      const dto = buildUserQueryDto({ offset: 0, limit: 10 });
      findAllUsersUseCaseMock.execute.mockResolvedValue([
        [buildUserEntity()],
        1,
      ]);
      const response = await userController.findAll(dto);
      expect(findAllUsersUseCaseMock.execute).toHaveBeenCalledWith(dto);
      expect(response).toBeInstanceOf(PaginatedResponseDto);
    });
  });

  describe('findOne', () => {
    it('should return a UserWithAccountResponseDto for the requested user and their account', async () => {
      const dto = buildIdDto();
      const userEntity = buildUserEntity();
      const accountEntity = buildAccountEntity();
      findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
      findAccountByOwnerIdUseCaseMock.execute.mockResolvedValue(accountEntity);
      const response = await userController.findOne(dto);
      expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(dto.id);
      expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(
        userEntity.id,
      );
      expect(response).toBeInstanceOf(UserWithAccountResponseDto);
    });

    it.each([new UserNotFoundError()])(
      'should propagate $name from FindUserByIdUseCase without fetching the account',
      async (error) => {
        const dto = buildIdDto();
        findUserByIdUseCaseMock.execute.mockRejectedValue(error);
        await expect(userController.findOne(dto)).rejects.toThrow(error);
        expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(dto.id);
        expect(findAccountByOwnerIdUseCaseMock.execute).not.toHaveBeenCalled();
      },
    );

    it.each([new AccountNotFoundError()])(
      'should propagate $name from FindAccountByOwnerIdUseCase',
      async (error) => {
        const dto = buildIdDto();
        const userEntity = buildUserEntity();
        findUserByIdUseCaseMock.execute.mockResolvedValue(userEntity);
        findAccountByOwnerIdUseCaseMock.execute.mockRejectedValue(error);
        await expect(userController.findOne(dto)).rejects.toThrow(error);
        expect(findUserByIdUseCaseMock.execute).toHaveBeenCalledWith(dto.id);
        expect(findAccountByOwnerIdUseCaseMock.execute).toHaveBeenCalledWith(
          userEntity.id,
        );
      },
    );
  });
});
