import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfigType } from '@/config/app.config';
import { User } from '@common/domains/users/domain/user.entity';

export type JwtPayload = {
  sub: number;
  name: string;
  email: string;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<AppConfigType>('app')!.jwt.secret,
    });
  }

  async validate(payload: JwtPayload): Promise<User> {
    const user = await User.findOne({ where: { id: payload.sub } });
    if (!user) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
