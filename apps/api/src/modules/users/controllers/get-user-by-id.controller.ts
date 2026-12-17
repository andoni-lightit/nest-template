import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { User } from '@common/domains/users/domain/user.entity';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { GetUserAction } from '@common/domains/users/actions/get-user.action';
import { BindModel } from '@api/decorators/bind-model.decorator';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';

type AuthenticatedRequest = ExpressRequest & { user: User };

@Controller('users')
export class GetUserByIdController {
  constructor(private readonly getUserAction: GetUserAction) {}

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  handle(
    @BindModel(User) user: User,
    @Request() req: AuthenticatedRequest,
  ): UserResponseDto {
    const ownUser = this.getUserAction.execute(user, req.user.id);

    return new UserResponseDto(ownUser);
  }
}
