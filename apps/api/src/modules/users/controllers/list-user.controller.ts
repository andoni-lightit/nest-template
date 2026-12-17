import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { ListUserAction } from '@/common/domains/users/actions/list-user.action';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';

@Controller('users')
export class ListUserController {
  constructor(private readonly listUserAction: ListUserAction) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async handle(): Promise<UserResponseDto[]> {
    const users = await this.listUserAction.execute();

    return users.map((user) => new UserResponseDto(user));
  }
}
