import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from '@common/domains/users/domain/user.entity';

@Injectable()
export class ValidateUserAction {
  async execute(email: string, password: string): Promise<User | null> {
    const user = await User.findOne({ where: { email } });
    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;

    return user;
  }
}
