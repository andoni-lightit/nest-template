import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { UpdateUserAction } from '@common/domains/users/actions/update-user.action';
import { User } from '@common/domains/users/domain/user.entity';
import { UpdateUserDto } from '@common/domains/users/dto/request/update-user.dto';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';
import { appConfig } from '@config/app.config';

jest.mock('@common/domains/users/domain/user.entity');

describe('UpdateUserAction', () => {
  let action: UpdateUserAction;
  let mockUser: jest.Mocked<User>;
  let saveSpy: jest.SpyInstance;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdateUserAction],
      imports: [ConfigModule.forRoot({ load: [appConfig] })],
    }).compile();

    action = module.get<UpdateUserAction>(UpdateUserAction);

    mockUser = new User() as jest.Mocked<User>;
    mockUser.id = 1;
    mockUser.name = 'testuser';
    mockUser.email = 'testuser@example.com';
    mockUser.password = 'existinghash';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(action).toBeDefined();
  });

  it('should hash the password when password is provided', async () => {
    const updateUserDto: UpdateUserDto = {
      password: 'newpassword123',
    };

    saveSpy = jest.spyOn(mockUser, 'save').mockResolvedValue(mockUser);

    await action.execute(mockUser, updateUserDto, mockUser.id);

    expect(mockUser.password).toMatch(/^\$2[aby]\$\d{2}\$.+/);
    expect(mockUser.password).not.toBe('newpassword123');
    expect(saveSpy).toHaveBeenCalled();
  });

  it('should not modify the password when password is omitted', async () => {
    const updateUserDto: UpdateUserDto = {
      name: 'updatedname',
    };

    saveSpy = jest.spyOn(mockUser, 'save').mockResolvedValue(mockUser);

    await action.execute(mockUser, updateUserDto, mockUser.id);

    expect(mockUser.password).toBe('existinghash');
    expect(mockUser.name).toBe('updatedname');
    expect(saveSpy).toHaveBeenCalled();
  });

  it('should update non-password fields and return the saved user', async () => {
    const updateUserDto: UpdateUserDto = {
      name: 'newname',
      email: 'newemail@example.com',
    };

    saveSpy = jest.spyOn(mockUser, 'save').mockResolvedValue(mockUser);

    const result = await action.execute(mockUser, updateUserDto, mockUser.id);

    expect(result).toMatchObject({
      id: 1,
      name: 'newname',
      email: 'newemail@example.com',
    });
    expect(saveSpy).toHaveBeenCalled();
  });

  it("should reject another user's account without saving it", async () => {
    saveSpy = jest.spyOn(mockUser, 'save').mockResolvedValue(mockUser);

    await expect(
      action.execute(mockUser, { name: 'newname' }, 2),
    ).rejects.toThrow(new ModelNotFoundException('User not found'));

    expect(mockUser.name).toBe('testuser');
    expect(saveSpy).not.toHaveBeenCalled();
  });
});
