import { Controller, Get } from '@nestjs/common';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { ListUserAction } from '@/common/domains/users/actions/list-user.action';

@Controller('users')
export class ListUserController {
  constructor(private readonly listUserAction: ListUserAction) {}

  @Get()
  async handle(): Promise<UserResponseDto[]> {
    const users = await this.listUserAction.execute();

    return users.map((user) => new UserResponseDto(user));
  }
}
