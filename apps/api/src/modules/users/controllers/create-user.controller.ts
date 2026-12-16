import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserRequest } from '@api/modules/users/requests/create-user.request';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { CreateUserAction } from '@common/domains/users/actions/create-user.action';

@Controller('users')
export class CreateUserController {
  constructor(private readonly createUserAction: CreateUserAction) {}

  @Post()
  async create(@Body() request: CreateUserRequest): Promise<UserResponseDto> {
    const user = await this.createUserAction.execute(request.toDto());

    return new UserResponseDto(user);
  }
}
