import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class InvalidActionException extends HttpException {
  constructor(
    message: string = 'This is an invalid action',
    data?: Record<string, any>,
  ) {
    super(HttpStatus.UNPROCESSABLE_ENTITY, 'invalid_action', message, data);
  }
}
