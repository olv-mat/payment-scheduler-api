import { validate } from 'class-validator';
import { buildCreateUserDto } from '../../test/factories/create-user.dto.factory';

describe('CreateUserDto', () => {
  it('should accept when is valid', async () => {
    const dto = buildCreateUserDto();
    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  describe('name', () => {
    it('should fail if is empty', async () => {
      const dto = buildCreateUserDto({ name: '' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('name');
      expect(error.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail if is not a string', async () => {
      const dto = buildCreateUserDto({ name: 123 });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('name');
      expect(error.constraints).toHaveProperty('isString');
    });
  });

  describe('email', () => {
    it('should fail if is empty', async () => {
      const dto = buildCreateUserDto({ email: '' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('email');
      expect(error.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail if is not an email', async () => {
      const dto = buildCreateUserDto({ email: 'john.doe' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('email');
      expect(error.constraints).toHaveProperty('isEmail');
    });
  });

  describe('password', () => {
    it('should fail if is empty', async () => {
      const dto = buildCreateUserDto({ password: '' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('password');
      expect(error.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail if is not strong', async () => {
      const dto = buildCreateUserDto({ password: '123' });
      const errors = await validate(dto);
      expect(errors.length).toBe(1);
      const error = errors[0];
      expect(error.property).toBe('password');
      expect(error.constraints).toHaveProperty('isStrongPassword');
    });
  });
});
