import {
  IsEmail,
  IsOptional,
  IsStrongPassword,
  MinLength,
} from 'class-validator';
import { UpdateUserDto } from '@common/domains/users/dto/request/update-user.dto';

export class UpdateUserRequest {
  @IsOptional()
  @MinLength(3)
  name?: string;

  @IsOptional()
  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
  })
  password?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  toDto(): UpdateUserDto {
    return new UpdateUserDto({
      name: this.name,
      email: this.email,
      password: this.password,
    });
  }
}
