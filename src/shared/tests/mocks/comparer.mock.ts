import { CryptographyComparer } from 'src/shared/domain/cryptography/comparer';

export const buildCryptographyComparerMock =
  (): jest.Mocked<CryptographyComparer> => ({
    compare: jest.fn(),
  });
