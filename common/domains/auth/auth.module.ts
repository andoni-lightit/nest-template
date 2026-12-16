import { Module } from '@nestjs/common';
import { LoginAction } from './actions/login.action';
import { ValidateUserAction } from './actions/validate-user.action';

@Module({
  providers: [LoginAction, ValidateUserAction],
  exports: [LoginAction, ValidateUserAction],
})
export class AuthActionsModule {}
