import { buildCryptographyHasherMock } from 'src/shared/tests/mocks/hasher.mock';
import { EmailAlreadyInUseError } from '../../domain/errors/email-already-in-use.error';
import { buildCreateUserInput } from '../../test/factories/create-user-input.type.factory';
import { buildUserEntity } from '../../test/factories/user.entity.factory';
import { buildUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { CreateUserUseCase } from './create-user.usecase';

describe('CreateUserUseCase', () => {
  let createUserUseCase: CreateUserUseCase;
  const userRepositoryMock = buildUserRepositoryMock();
  const cryptographyHasherMock = buildCryptographyHasherMock();

  beforeEach(() => {
    jest.clearAllMocks();
    createUserUseCase = new CreateUserUseCase(
      userRepositoryMock,
      cryptographyHasherMock,
    );
  });

  describe('execute', () => {
    it('should create and return a UserEntity when the email is not in use', async () => {
      const input = buildCreateUserInput();
      const userEntity = buildUserEntity();
      const hash =
        '$2b$10$Zk3vQ9mT1pXr7LwB2eYd0uHq8sN4cVjF6aRtGz1WoMiE5yKxPb2Ud';
      userRepositoryMock.findByEmail.mockResolvedValue(null);
      cryptographyHasherMock.hash.mockResolvedValue(hash);
      userRepositoryMock.create.mockResolvedValue(userEntity);
      const result = await createUserUseCase.execute(input);
      expect(result).toEqual(userEntity);
      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(input.email);
      expect(cryptographyHasherMock.hash).toHaveBeenCalledWith(input.password);
      expect(userRepositoryMock.create).toHaveBeenCalledWith({
        ...input,
        password: hash,
      });
    });

    it('should throw an EmailAlreadyInUseError when the email is already in use', async () => {
      const input = buildCreateUserInput();
      const userEntity = buildUserEntity();
      userRepositoryMock.findByEmail.mockResolvedValue(userEntity);
      await expect(createUserUseCase.execute(input)).rejects.toThrow(
        EmailAlreadyInUseError,
      );
      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(input.email);
      expect(cryptographyHasherMock.hash).not.toHaveBeenCalled();
      expect(userRepositoryMock.create).not.toHaveBeenCalledWith();
    });
  });
});
