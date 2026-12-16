import { Module } from '@nestjs/common';
import { UsersModule as UsersDomainModule } from '@common/domains/users/users.module';
import { CreateUserController } from './controllers/create-user.controller';
import { GetUserByIdController } from './controllers/get-user-by-id.controller';
import { UpdateUserController } from './controllers/update-user.controller';
import { ListUserController } from './controllers/list-user.controller';

@Module({
  imports: [UsersDomainModule],
  providers: [],
  exports: [],
  controllers: [
    CreateUserController,
    GetUserByIdController,
    UpdateUserController,
    ListUserController,
  ],
})
export class UsersModule {}
