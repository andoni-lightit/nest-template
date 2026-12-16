import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class ModelNotFoundException extends HttpException {
  constructor(message?: string, data?: Record<string, any>) {
    super(HttpStatus.NOT_FOUND, 'entity_not_found', message, data);
  }
}
