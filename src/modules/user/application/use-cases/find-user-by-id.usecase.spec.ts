import { UserNotFoundError } from '../../domain/errors/user-not-found.error';
import { buildUserEntity } from '../../test/factories/user.entity.factory';
import { buildUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { FindUserByIdUseCase } from './find-user-by-id.usecase';

describe('FindUserByIdUseCase', () => {
  let findUserByIdUseCase: FindUserByIdUseCase;
  const userRepositoryMock = buildUserRepositoryMock();

  beforeEach(() => {
    jest.clearAllMocks();
    findUserByIdUseCase = new FindUserByIdUseCase(userRepositoryMock);
  });

  describe('execute', () => {
    it('should return a UserEntity when the user exists', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      const userEntity = buildUserEntity();
      userRepositoryMock.findById.mockResolvedValue(userEntity);
      const response = await findUserByIdUseCase.execute(id);
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(response).toBe(userEntity);
    });

    it('should throw a UserNotFoundError when the user does not exist', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      userRepositoryMock.findById.mockResolvedValue(null);
      await expect(findUserByIdUseCase.execute(id)).rejects.toThrow(
        UserNotFoundError,
      );
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
    });
  });
});
