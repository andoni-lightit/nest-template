import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfigType } from '@/config/app.config';

export type JwtPayload = {
  sub: number;
  username: string;
};

export class PublicUser {
  id: number;
  username: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<AppConfigType>('app')!.jwt.secret,
    });
  }

  validate(payload: JwtPayload): PublicUser {
    return { id: payload.sub, username: payload.username };
  }
}
