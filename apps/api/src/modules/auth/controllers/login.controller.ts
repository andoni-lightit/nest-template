import { Controller, Post, Request, UseGuards } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { LoginAction } from '@common/domains/auth/actions/login.action';
import { LoginResponseDto } from '@common/domains/auth/dto/response/login-response.dto';
import { User } from '@common/domains/users/domain/user.entity';
import { LocalAuthGuard } from '@api/auth/strategies/local/local-auth.guard';

type AuthenticatedRequest = ExpressRequest & { user: User };

@Controller('auth')
export class LoginController {
  constructor(private readonly loginAction: LoginAction) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  handle(@Request() req: AuthenticatedRequest): LoginResponseDto {
    const result = this.loginAction.execute({
      name: req.user.name,
      email: req.user.email,
      sub: req.user.id,
    });

    return new LoginResponseDto(result.accessToken);
  }
}
