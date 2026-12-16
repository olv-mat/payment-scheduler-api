import { UserRepository } from '../../domain/repositories/user.repository';

export const buildUserRepositoryMock = (): jest.Mocked<UserRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  findByEmail: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});
