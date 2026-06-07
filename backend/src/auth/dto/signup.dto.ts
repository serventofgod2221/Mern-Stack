import { IsEmail, IsString, MinLength } from 'class-validator';

export class SignupDto {
  @IsEmail()
  email!: string;

  @IsString()
  username!: string;

  @IsString()
  phone!: string;

  @MinLength(6)
  password!: string;
}
