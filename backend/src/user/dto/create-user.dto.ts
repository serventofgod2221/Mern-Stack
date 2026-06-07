import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsString()
  phone!: string;
  @IsString()
  username!: string;
  @MinLength(6)
  password!: string;
}
