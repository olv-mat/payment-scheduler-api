import { validate } from 'class-validator';
import { buildLoginDto } from '../../tests/factories/login.dto.factory';

describe('LoginDto', () => {
  it('should accept when is valid', async () => {
    const dto = buildLoginDto();
    const erros = await validate(dto);
    expect(erros.length).toBe(0);
  });

  describe('email', () => {
    it('should fail if is empty', async () => {
      const dto = buildLoginDto({ email: '' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('email');
      expect(error.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail if is not an email', async () => {
      const dto = buildLoginDto({ email: 'john.doe' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('email');
      expect(error.constraints).toHaveProperty('isEmail');
    });
  });

  describe('password', () => {
    it('should fail if is empty', async () => {
      const dto = buildLoginDto({ password: '' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('password');
      expect(error.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail if is not a string', async () => {
      const dto = buildLoginDto({ password: true });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('password');
      expect(error.constraints).toHaveProperty('isString');
    });
  });
});
