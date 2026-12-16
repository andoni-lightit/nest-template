import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class RelationNotFoundException extends HttpException {
  constructor(message?: string, data?: Record<string, any>) {
    super(HttpStatus.UNPROCESSABLE_ENTITY, 'relation_not_found', message, data);
  }
}
