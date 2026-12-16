import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class ValidationFailedException extends HttpException {
  constructor(message: string) {
    super(HttpStatus.UNPROCESSABLE_ENTITY, 'validation_failed', message);
  }
}
