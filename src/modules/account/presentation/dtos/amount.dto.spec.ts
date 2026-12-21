import { validate } from 'class-validator';
import { buildAmountDto } from '../../tests/factories/amount.dto.factory';

describe('AmountDto', () => {
  it('should accept when is valid', async () => {
    const dto = buildAmountDto();
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  describe('amount', () => {
    it('should fail if is empty', async () => {
      const dto = buildAmountDto({ amount: undefined });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('amount');
      expect(error.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail if is not a number', async () => {
      const dto = buildAmountDto({ amount: '1000' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('amount');
      expect(error.constraints).toHaveProperty('isNumber');
    });

    it('should fail if it is equal to 0', async () => {
      const dto = buildAmountDto({ amount: 0 });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('amount');
      expect(error.constraints).toHaveProperty('notEquals');
    });
  });
});
