import { buildUserEntity } from '../../test/factories/user.entity.factory';
import { buildUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { FindUserByEmailUseCase } from './find-user-by-email.usecase';

describe('FindUserByEmailUseCase', () => {
  let findUserByEmailUseCase: FindUserByEmailUseCase;
  const userRepositoryMock = buildUserRepositoryMock();

  beforeEach(() => {
    jest.clearAllMocks();
    findUserByEmailUseCase = new FindUserByEmailUseCase(userRepositoryMock);
  });

  describe('execute', () => {
    it('should return a UserEntity when a user with the given email exists', async () => {
      const userEntity = buildUserEntity();
      const email = 'john.doe@test.com';
      userRepositoryMock.findByEmail.mockResolvedValue(userEntity);
      const response = await findUserByEmailUseCase.execute(email);
      expect(response).toEqual(userEntity);
      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(email);
    });

    it('should return null when no UserEntity is found with the given email', async () => {
      const email = 'john.doe@test.com';
      userRepositoryMock.findByEmail.mockResolvedValue(null);
      const response = await findUserByEmailUseCase.execute(email);
      expect(response).toBeNull();
      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(email);
    });
  });
});
