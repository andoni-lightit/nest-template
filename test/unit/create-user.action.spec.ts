import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { CreateUserAction } from '@common/domains/users/actions/create-user.action';
import { CreateUserDto } from '@common/domains/users/dto/request/create-user.dto';
import { User } from '@common/domains/users/domain/user.entity';
import { JobDispatcher } from '@/apps/queue-worker/queue/dispatcher/job-dispatcher.service';
import { JobsModule } from '@/common/jobs/jobs.module';
import { appConfig } from '@config/app.config';

jest.mock('@common/domains/users/domain/user.entity');

describe('CreateUserAction', () => {
  let action: CreateUserAction;
  let mockUser: jest.Mocked<User>;
  let saveSpy: jest.SpyInstance;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateUserAction, JobDispatcher],
      imports: [ConfigModule.forRoot({ load: [appConfig] }), JobsModule],
    }).compile();

    action = module.get<CreateUserAction>(CreateUserAction);

    mockUser = new User() as jest.Mocked<User>;
    (User as unknown as jest.Mock).mockImplementation(() => mockUser);

    jest.spyOn(JobDispatcher.prototype, 'dispatch').mockImplementation(() => {
      return null;
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(action).toBeDefined();
  });

  it('should create a user with hashed password', async () => {
    const createUserDto = new CreateUserDto({
      name: 'testuser',
      email: 'testuser@example.com',
      password: 'testpassword123',
    });

    saveSpy = jest.spyOn(mockUser, 'save').mockResolvedValue(mockUser);

    const result = await action.execute(createUserDto);

    expect(mockUser.name).toBe(createUserDto.name);
    expect(mockUser.email).toBe(createUserDto.email);
    expect(mockUser.password).toMatch(/^\$2[aby]\$\d{2}\$.+/);
    expect(mockUser.password).not.toBe(createUserDto.password);
    expect(saveSpy).toHaveBeenCalled();

    expect(result).toBe(mockUser);
  });
});
