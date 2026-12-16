import { appConfig, AppConfigType } from '@/config/app.config';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { timingSafeEqual, createHash } from 'crypto';
import { BasicStrategy as Strategy } from 'passport-http';

@Injectable()
export class SwaggerStrategy extends PassportStrategy(Strategy, 'basic') {
  constructor(@Inject(appConfig.KEY) private config: AppConfigType) {
    super();
  }

  validate(username: string, password: string): boolean {
    if (!this.config.swagger.username || !this.config.swagger.password) {
      throw new UnauthorizedException();
    }

    const usernameMatch = timingSafeEqual(
      SwaggerStrategy.hash(username),
      SwaggerStrategy.hash(this.config.swagger.username),
    );
    const passwordMatch = timingSafeEqual(
      SwaggerStrategy.hash(password),
      SwaggerStrategy.hash(this.config.swagger.password),
    );

    if (usernameMatch && passwordMatch) {
      return true;
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  private static hash(value: string): Buffer {
    return createHash('sha256').update(value).digest();
  }
}
