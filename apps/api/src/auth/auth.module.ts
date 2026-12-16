import { Module } from '@nestjs/common';
import { LocalStrategy } from './strategies/local/local.strategy';
import { UsersModule } from '@api/modules/users/users.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { LoginController } from '@api/modules/auth/controllers/login.controller';
import { GetProfileController } from '@api/modules/auth/controllers/profile.controller';
import { AuthActionsModule } from '@common/domains/auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppConfigType } from '@/config/app.config';
import { JwtStrategy } from './strategies/jwt/jwt.strategy';
import { SwaggerStrategy } from './strategies/swagger/swagger.strategy';
import { ENVIRONMENTS } from '@/config/env.validation';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): JwtModuleOptions => {
        const appConfig = configService.get<AppConfigType>('app')!;
        return {
          secret: appConfig.jwt.secret,
          signOptions: { expiresIn: appConfig.jwt.expiresIn },
        };
      },
    }),
    AuthActionsModule,
    ConfigModule,
  ],
  providers: [
    LocalStrategy,
    JwtStrategy,
    ...(process.env.NODE_ENV === ENVIRONMENTS.DEVELOPMENT
      ? [SwaggerStrategy]
      : []),
  ],
  exports: [],
  controllers: [LoginController, GetProfileController],
})
export class AuthModule {}
