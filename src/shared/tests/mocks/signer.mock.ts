import { CryptographySigner } from 'src/shared/domain/cryptography/signer';

export const buildCryptographySignerMock =
  (): jest.Mocked<CryptographySigner> => ({
    sign: jest.fn(),
  });
