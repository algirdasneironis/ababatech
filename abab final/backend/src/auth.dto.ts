import { IsString, MinLength } from 'class-validator';

export class AuthDto {
  @IsString()
  @MinLength(3, { message: 'Username must be at least 3 characters' })
  username: string;

  @IsString()
  @MinLength(4, { message: 'Password must be at least 4 characters' })
  password: string;
}
