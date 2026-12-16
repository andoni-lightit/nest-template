import { Controller, Get } from '@nestjs/common';
import { User } from '@common/domains/users/domain/user.entity';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { BindModel } from '@api/decorators/bind-model.decorator';

@Controller('users')
export class GetUserByIdController {
  @Get(':id')
  handle(@BindModel(User) user: User): UserResponseDto {
    return new UserResponseDto(user);
  }
}
