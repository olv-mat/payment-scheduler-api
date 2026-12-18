import 'reflect-metadata';
import { buildUserQueryDto } from '../../test/factories/user-query.dto.factory';
import { buildUserEntity } from '../../test/factories/user.entity.factory';
import { buildUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { FindAllUsersUseCase } from './find-all-users.usecase';

describe('FindAllUsersUseCase', () => {
  let findAllUsersUseCase: FindAllUsersUseCase;
  const userRepositoryMock = buildUserRepositoryMock();

  beforeEach(() => {
    jest.clearAllMocks();
    findAllUsersUseCase = new FindAllUsersUseCase(userRepositoryMock);
  });

  describe('execute', () => {
    it('should return a list of UserEntity and total count', async () => {
      const dto = buildUserQueryDto();
      const userEntities = [buildUserEntity()];
      userRepositoryMock.findAll.mockResolvedValue([
        userEntities,
        userEntities.length,
      ]);
      const result = await findAllUsersUseCase.execute(dto);
      expect(result).toEqual([userEntities, userEntities.length]);
      expect(userRepositoryMock.findAll).toHaveBeenCalledWith(dto);
    });
  });
});
