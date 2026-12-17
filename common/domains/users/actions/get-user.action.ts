import { Injectable } from '@nestjs/common';
import { User } from '@common/domains/users/domain/user.entity';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

@Injectable()
export class GetUserAction {
  execute(user: User, authenticatedUserId: number): User {
    if (user.id !== authenticatedUserId) {
      throw new ModelNotFoundException('User not found');
    }

    return user;
  }
}
