import { buildCryptographyHasherMock } from 'src/shared/tests/mocks/hasher.mock';
import { EmailAlreadyInUseError } from '../../domain/errors/email-already-in-use.error';
import { UserNotFoundError } from '../../domain/errors/user-not-found.error';
import { buildUpdateUserInput } from '../../test/factories/update-user-input.type.factory';
import { buildUserEntity } from '../../test/factories/user.entity.factory';
import { buildUserRepositoryMock } from '../../test/mocks/user.repository.mock';
import { UpdateUserUseCase } from './update-user.usecase';

describe('UpdateUserUseCase', () => {
  let updateUserUseCase: UpdateUserUseCase;
  const userRepositoryMock = buildUserRepositoryMock();
  const cryptographyHasherMock = buildCryptographyHasherMock();

  beforeEach(() => {
    jest.clearAllMocks();
    updateUserUseCase = new UpdateUserUseCase(
      userRepositoryMock,
      cryptographyHasherMock,
    );
  });

  describe('execute', () => {
    it('should update a UserEntity without changing the password when no password is provided', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      const input = buildUpdateUserInput({ name: 'John' });
      const userEntity = buildUserEntity();
      userRepositoryMock.findById.mockResolvedValue(userEntity);
      const result = await updateUserUseCase.execute(id, input);
      expect(result).toBeUndefined();
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.findByEmail).not.toHaveBeenCalled();
      expect(cryptographyHasherMock.hash).not.toHaveBeenCalled();
      expect(userRepositoryMock.update).toHaveBeenCalledWith(
        userEntity.id,
        input,
      );
    });

    it('should hash the password and update a UserEntity when a password is provided', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      const input = buildUpdateUserInput({ password: '@JohnDoe123' });
      const userEntity = buildUserEntity();
      const hash = 'hash';
      userRepositoryMock.findById.mockResolvedValue(userEntity);
      cryptographyHasherMock.hash.mockResolvedValue(hash);
      const result = await updateUserUseCase.execute(id, input);
      expect(result).toBeUndefined();
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.findByEmail).not.toHaveBeenCalled();
      expect(cryptographyHasherMock.hash).toHaveBeenCalledWith(input.password);
      expect(userRepositoryMock.update).toHaveBeenCalledWith(userEntity.id, {
        ...input,
        password: hash,
      });
    });

    it('should update a UserEntity when the email is changed and not in use', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      const input = buildUpdateUserInput({ email: 'john@test.com' });
      const userEntity = buildUserEntity();
      userRepositoryMock.findById.mockResolvedValue(userEntity);
      userRepositoryMock.findByEmail.mockResolvedValue(null);
      const result = await updateUserUseCase.execute(id, input);
      expect(result).toBeUndefined();
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(input.email);
      expect(cryptographyHasherMock.hash).not.toHaveBeenCalled();
      expect(userRepositoryMock.update).toHaveBeenCalledWith(
        userEntity.id,
        input,
      );
    });

    it('should not check the email availability when the email is unchanged', async () => {
      const id = '8ca0387e-9dc5-47e5-8bac-82463d9e612a';
      const input = buildUpdateUserInput({
        name: 'John',
        email: 'john.doe@test.com',
      });
      const userEntity = buildUserEntity();
      userRepositoryMock.findById.mockResolvedValue(userEntity);
      const result = await updateUserUseCase.execute(id, input);
      expect(result).toBeUndefined();
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.findByEmail).not.toHaveBeenCalled();
      expect(cryptographyHasherMock.hash).not.toHaveBeenCalled();
      expect(userRepositoryMock.update).toHaveBeenCalledWith(
        userEntity.id,
        input,
      );
    });

    it('should throw UserNotFoundError when the UserEntity does not exist', async () => {
      const id = '3f2b6c1e-5a7d-4e8b-9c0a-1d2e3f4a5b6c';
      const input = buildUpdateUserInput({ name: 'Jane Doe' });
      userRepositoryMock.findById.mockResolvedValue(null);
      await expect(updateUserUseCase.execute(id, input)).rejects.toThrow(
        UserNotFoundError,
      );
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.findByEmail).not.toHaveBeenCalled();
      expect(cryptographyHasherMock.hash).not.toHaveBeenCalled();
      expect(userRepositoryMock.update).not.toHaveBeenCalled();
    });

    it('should throw EmailAlreadyInUseError when the new email is already in use', async () => {
      const id = '3f2b6c1e-5a7d-4e8b-9c0a-1d2e3f4a5b6c';
      const input = buildUpdateUserInput({ email: 'john.doe@test.com' });
      const userEntity = buildUserEntity({
        id: id,
        name: 'Jane Doe',
        email: 'jane.doe@test.com',
      });
      userRepositoryMock.findById.mockResolvedValue(userEntity);
      userRepositoryMock.findByEmail.mockResolvedValue(buildUserEntity());
      await expect(updateUserUseCase.execute(id, input)).rejects.toThrow(
        EmailAlreadyInUseError,
      );
      expect(userRepositoryMock.findById).toHaveBeenCalledWith(id);
      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(input.email);
      expect(cryptographyHasherMock.hash).not.toHaveBeenCalled();
      expect(userRepositoryMock.update).not.toHaveBeenCalled();
    });
  });
});
