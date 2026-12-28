import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { LoginCredentials } from '../../domain/types/login-credentials.type';

export class LoginDto implements LoginCredentials {
  @IsNotEmpty()
  @IsEmail()
  public readonly email!: string;

  @IsNotEmpty()
  @IsString()
  public readonly password!: string;
}
