import { Test, TestingModule } from '@nestjs/testing';
import { GetUserAction } from '@common/domains/users/actions/get-user.action';
import { User } from '@common/domains/users/domain/user.entity';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

jest.mock('@common/domains/users/domain/user.entity');

describe('GetUserAction', () => {
  let action: GetUserAction;
  let mockUser: User;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GetUserAction],
    }).compile();

    action = module.get<GetUserAction>(GetUserAction);
    mockUser = Object.assign(new User(), { id: 1 });
  });

  it('should return the authenticated user', () => {
    expect(action.execute(mockUser, 1)).toBe(mockUser);
  });

  it("should reject another user's account", () => {
    expect(() => action.execute(mockUser, 2)).toThrow(
      new ModelNotFoundException('User not found'),
    );
  });
});
