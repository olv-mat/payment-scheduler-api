import { buildUserEntity } from 'src/modules/user/test/factories/user.entity.factory';
import { AuthenticationResult } from '../../domain/types/authentication-result.type';

export const buildAuthenticationResult = (
  override?: Partial<AuthenticationResult>,
): AuthenticationResult => ({
  user: buildUserEntity(),
  token:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI4Y2EwMzg3ZS05ZGM1LTQ3ZTUtOGJhYy04MjQ2M2Q5ZTYxMmEiLCJuYW1lIjoiSm9obiBEb2UiLCJlbWFpbCI6ImpvaG4uZG9lQHRlc3QuY29tIiwiaWF0IjoxNTE2MjM5MDIyfQ.zMxcGO8Fqenj2SmpEbBGJEHcUkYDCcuvjk2TxX9-DYg',
  ...override,
});
