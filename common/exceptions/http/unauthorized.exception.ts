import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class UnauthorizedException extends HttpException {
  constructor(message?: string, data?: Record<string, any>) {
    super(HttpStatus.UNAUTHORIZED, 'unauthorized', message, data);
  }
}
