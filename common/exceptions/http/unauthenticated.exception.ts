import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class UnauthenticatedException extends HttpException {
  constructor(message?: string, data?: Record<string, any>) {
    super(HttpStatus.UNAUTHORIZED, 'unauthenticated', message, data);
  }
}
