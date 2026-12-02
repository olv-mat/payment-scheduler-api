import 'reflect-metadata';
import { makeUserQueryDto } from '../../test/factories/user-query.dto.factory';
import { makeUserEntity } from '../../test/factories/user.entity.factory';
import { makeUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { FindAllUsersUseCase } from './find-all-users.usecase';

describe('FindAllUsersUseCase', () => {
  let findAllUsersUseCase: FindAllUsersUseCase;
  const userRepositoryMock = makeUserRepositoryMock();

  beforeEach(() => {
    jest.clearAllMocks();
    findAllUsersUseCase = new FindAllUsersUseCase(userRepositoryMock);
  });

  describe('execute', () => {
    it('should return UserEntity[] and total count from UserRepository', async () => {
      const dto = makeUserQueryDto();
      const userEntities = [makeUserEntity()];
      userRepositoryMock.findAll.mockResolvedValue([
        userEntities,
        userEntities.length,
      ]);
      const response = await findAllUsersUseCase.execute(dto);
      expect(response).toEqual([userEntities, userEntities.length]);
      expect(userRepositoryMock.findAll).toHaveBeenCalledWith(dto);
    });
  });
});
