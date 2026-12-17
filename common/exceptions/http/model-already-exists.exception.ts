import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class ModelAlreadyExistsException extends HttpException {
  constructor(message?: string, data?: Record<string, any>) {
    super(HttpStatus.CONFLICT, 'entity_already_exists', message, data);
  }
}
