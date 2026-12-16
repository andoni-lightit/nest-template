import { Expose, plainToInstance } from 'class-transformer';
import { User } from '@common/domains/users/domain/user.entity';

export class UserResponseDto {
  constructor(user: User) {
    return plainToInstance(UserResponseDto, user);
  }

  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  email: string;

  @Expose()
  created_at: Date;

  @Expose()
  updated_at: Date;
}
