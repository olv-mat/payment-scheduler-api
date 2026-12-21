import { AmountDto } from '../../presentation/dtos/amount.dto';

export const buildAmountDto = (
  override?: Partial<Record<keyof AmountDto, unknown>>,
): AmountDto => {
  return Object.assign(new AmountDto(), {
    amount: 1000,
    ...override,
  });
};
