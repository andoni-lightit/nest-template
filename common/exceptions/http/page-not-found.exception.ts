import { HttpStatus } from '@nestjs/common';
import { HttpException } from './http.exception';

export class PageNotFoundException extends HttpException {
  constructor(message?: string, data?: Record<string, any>) {
    super(HttpStatus.NOT_FOUND, 'page_not_found', message, data);
  }
}
