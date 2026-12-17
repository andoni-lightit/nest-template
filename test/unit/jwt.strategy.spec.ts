import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from '@api/auth/strategies/jwt/jwt.strategy';
import { User } from '@common/domains/users/domain/user.entity';

jest.mock('@common/domains/users/domain/user.entity');

describe('JwtStrategy', () => {
  const payload = { sub: 1, name: 'user1', email: 'user1@example.com' };
  let strategy: JwtStrategy;

  beforeEach(() => {
    strategy = new JwtStrategy(
      new ConfigService({ app: { jwt: { secret: 'test-secret' } } }),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return the full user the token belongs to', async () => {
    const mockUser = Object.assign(new User(), { id: 1 });
    const findOneSpy = jest.spyOn(User, 'findOne').mockResolvedValue(mockUser);

    await expect(strategy.validate(payload)).resolves.toBe(mockUser);
    expect(findOneSpy).toHaveBeenCalledWith({ where: { id: 1 } });
  });

  it('should reject the token when the user no longer exists', async () => {
    jest.spyOn(User, 'findOne').mockResolvedValue(null);

    await expect(strategy.validate(payload)).rejects.toThrow(
      UnauthorizedException,
    );
  });
});
