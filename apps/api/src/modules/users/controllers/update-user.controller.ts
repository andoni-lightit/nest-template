import { Controller, Patch, Body } from '@nestjs/common';
import { UpdateUserRequest } from '@api/modules/users/requests/update-user.request';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { User } from '@common/domains/users/domain/user.entity';
import { UpdateUserAction } from '@common/domains/users/actions/update-user.action';
import { BindModel } from '@api/decorators/bind-model.decorator';

@Controller('users')
export class UpdateUserController {
  constructor(private readonly updateUserAction: UpdateUserAction) {}

  @Patch(':id')
  async handle(
    @BindModel(User) user: User,
    @Body() request: UpdateUserRequest,
  ): Promise<UserResponseDto> {
    const updatedUser = await this.updateUserAction.execute(
      user,
      request.toDto(),
    );

    return new UserResponseDto(updatedUser);
  }
}
