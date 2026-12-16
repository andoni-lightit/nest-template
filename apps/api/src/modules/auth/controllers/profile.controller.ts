import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { User } from '@common/domains/users/domain/user.entity';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';

type AuthenticatedRequest = ExpressRequest & { user: User };

@Controller('auth')
export class GetProfileController {
  @UseGuards(JwtAuthGuard)
  @Get('me')
  handle(@Request() req: AuthenticatedRequest): UserResponseDto {
    return new UserResponseDto(req.user);
  }
}
