import { Test, TestingModule } from '@nestjs/testing';
import { ListUserAction } from '@/common/domains/users/actions/list-user.action';
import { User } from '@common/domains/users/domain/user.entity';

jest.mock('@common/domains/users/domain/user.entity');

describe('ListUserAction', () => {
  let action: ListUserAction;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListUserAction],
    }).compile();

    action = module.get<ListUserAction>(ListUserAction);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(action).toBeDefined();
  });

  it('should return an array of users', async () => {
    const mockUsers = [
      Object.assign(new User(), {
        id: 1,
        name: 'user1',
        email: 'user1@example.com',
        password: 'password1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }),
      Object.assign(new User(), {
        id: 2,
        name: 'user2',
        email: 'user2@example.com',
        password: 'password2',
        createdAt: new Date(),
        updatedAt: new Date(),
      }),
    ];

    const findSpy = jest.spyOn(User, 'find').mockResolvedValue(mockUsers);

    const result = await action.execute();

    expect(findSpy).toHaveBeenCalled();
    expect(result).toEqual(mockUsers);
    expect(result).toHaveLength(2);
  });

  it('should return an empty array when no users exist', async () => {
    const findSpy = jest.spyOn(User, 'find').mockResolvedValue([]);

    const result = await action.execute();

    expect(findSpy).toHaveBeenCalled();
    expect(result).toEqual([]);
    expect(result).toHaveLength(0);
  });
});
