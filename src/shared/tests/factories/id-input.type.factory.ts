import { IdInput } from 'src/shared/domain/types/id-input.type';

export const buildIdInput = (override?: Partial<IdInput>): IdInput => ({
  id: '8ca0387e-9dc5-47e5-8bac-82463d9e612a',
  ...override,
});
