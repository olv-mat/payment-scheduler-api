import { UserNotFoundError } from '../../domain/errors/user-not-found.error';
import { buildUserEntity } from '../../test/factories/user.entity.factory';
import { buildUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { DeleteUserUseCase } from './delete-user.usecase';

describe('DeleteUserUseCase', () => {
  let deleteUserUseCase: DeleteUserUseCase;
  const userRepositoryMock = buildUserRepositoryMock();

  beforeEach(() => {
    jest.clearAllMocks();
    deleteUserUseCase = new DeleteUserUseCase(userRepositoryMock);
  });

  describe('execute', () => {
    it('should delete the UserEntity when it exists', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      const userEntity = buildUserEntity();
      userRepositoryMock.findById.mockResolvedValue(userEntity);
      const result = await deleteUserUseCase.execute(id);
      expect(result).toBeUndefined();
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.delete).toHaveBeenLastCalledWith(userEntity.id);
    });

    it('should throw UserNotFoundError when the UserEntity does not exist', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      userRepositoryMock.findById.mockResolvedValue(null);
      await expect(deleteUserUseCase.execute(id)).rejects.toThrow(
        UserNotFoundError,
      );
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.delete).not.toHaveBeenCalled();
    });
  });
});
