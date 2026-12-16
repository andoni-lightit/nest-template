import { ConflictException, Inject, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { User } from '@common/domains/users/domain/user.entity';
import { CreateUserDto } from '@common/domains/users/dto/request/create-user.dto';
import { JobDispatcher } from '@/apps/queue-worker/queue/dispatcher/job-dispatcher.service';
import { TestJob } from '@common/jobs/test.job';
import { appConfig, AppConfigType } from '@config/app.config';

@Injectable()
export class CreateUserAction {
  constructor(
    @Inject(appConfig.KEY)
    private readonly config: AppConfigType,
    private readonly dispatcher: JobDispatcher,
    private readonly testJob: TestJob,
  ) {}

  async execute(createUserDto: CreateUserDto): Promise<User> {
    const emailExists = await User.existsBy({
      email: createUserDto.email,
    });

    if (emailExists) {
      throw new ConflictException('Email already exists');
    }

    const user = new User();
    user.name = createUserDto.name;
    user.email = createUserDto.email;
    user.password = await bcrypt.hash(
      createUserDto.password,
      this.config.bcrypt.saltRounds,
    );

    await user.save();

    this.dispatcher.dispatch(this.testJob, {
      test: `User created: ${user.email}`,
    });

    return user;
  }
}
