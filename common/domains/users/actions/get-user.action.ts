import { Injectable } from '@nestjs/common';
import { User } from '@common/domains/users/domain/user.entity';

@Injectable()
export class GetUserAction {
  async execute(id: number): Promise<User | null> {
    const user = await User.findOne({ where: { id } });

    if (!user) {
      return null;
    }

    return user;
  }
}
