import { CryptographyHasher } from 'src/shared/domain/cryptography/hasher';

export const buildCryptographyHasherMock =
  (): jest.Mocked<CryptographyHasher> => ({
    hash: jest.fn(),
  });
