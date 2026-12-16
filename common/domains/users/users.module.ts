import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@common/domains/users/domain/user.entity';
import { CreateUserAction } from './actions/create-user.action';
import { GetUserAction } from './actions/get-user.action';
import { UpdateUserAction } from './actions/update-user.action';
import { ListUserAction } from './actions/list-user.action';
import { DispatcherModule } from '@/apps/queue-worker/queue/dispatcher/dispatcher.module';
import { JobsModule } from '@/common/jobs/jobs.module';

@Module({
  imports: [TypeOrmModule.forFeature([User]), DispatcherModule, JobsModule],
  providers: [
    CreateUserAction,
    GetUserAction,
    UpdateUserAction,
    ListUserAction,
  ],
  exports: [CreateUserAction, GetUserAction, UpdateUserAction, ListUserAction],
})
export class UsersModule {}
