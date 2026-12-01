import 'reflect-metadata';
import { UserEntity } from '../../domain/entities/user.entity';
import { makeUserQueryDto } from '../../test/factories/user-query.dto.factory';
import { makeUserEntity } from '../../test/factories/user.entity.factory';
import { makeUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { FindAllUsersUseCase } from './find-all-users.usecase';

describe('FindAllUsersUseCase', () => {
  let findAllUsersUseCase: FindAllUsersUseCase;
  const userRepository = makeUserRepositoryMock();

  beforeEach(() => {
    jest.clearAllMocks();
    findAllUsersUseCase = new FindAllUsersUseCase(userRepository);
  });

  describe('execute', () => {
    it('should return UserEntity[] and total count from UserRepository', async () => {
      const dto = makeUserQueryDto();
      const userEntityAndCount: [UserEntity[], number] = [
        [makeUserEntity()],
        1,
      ];
      userRepository.findAll.mockResolvedValue(userEntityAndCount);
      const response = await findAllUsersUseCase.execute(dto);
      expect(response).toEqual(userEntityAndCount);
      expect(userRepository.findAll).toHaveBeenCalledWith(dto);
    });
  });
});
