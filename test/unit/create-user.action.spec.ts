import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { CreateUserAction } from '@common/domains/users/actions/create-user.action';
import { CreateUserDto } from '@common/domains/users/dto/request/create-user.dto';
import { User } from '@common/domains/users/domain/user.entity';
import { ModelAlreadyExistsException } from '@common/exceptions/http/model-already-exists.exception';
import { appConfig } from '@config/app.config';

jest.mock('@common/domains/users/domain/user.entity');

describe('CreateUserAction', () => {
  let action: CreateUserAction;
  let mockUser: jest.Mocked<User>;
  let saveSpy: jest.SpyInstance;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CreateUserAction],
      imports: [ConfigModule.forRoot({ load: [appConfig] })],
    }).compile();

    action = module.get<CreateUserAction>(CreateUserAction);

    mockUser = new User() as jest.Mocked<User>;
    (User as unknown as jest.Mock).mockImplementation(() => mockUser);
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

  it('should reject an email that is already registered without saving', async () => {
    const createUserDto = new CreateUserDto({
      name: 'testuser',
      email: 'testuser@example.com',
      password: 'testpassword123',
    });

    jest.spyOn(User, 'existsBy').mockResolvedValueOnce(true);
    saveSpy = jest.spyOn(mockUser, 'save').mockResolvedValue(mockUser);

    await expect(action.execute(createUserDto)).rejects.toThrow(
      new ModelAlreadyExistsException('Email already exists'),
    );

    expect(saveSpy).not.toHaveBeenCalled();
  });
});
