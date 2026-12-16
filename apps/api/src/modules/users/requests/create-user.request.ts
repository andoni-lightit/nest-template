import {
  IsEmail,
  IsNotEmpty,
  IsStrongPassword,
  MinLength,
} from 'class-validator';
import { CreateUserDto } from '@common/domains/users/dto/request/create-user.dto';

export class CreateUserRequest {
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsNotEmpty()
  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
  })
  password: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  toDto(): CreateUserDto {
    return new CreateUserDto({
      name: this.name,
      email: this.email,
      password: this.password,
    });
  }
}
