import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
  UnprocessableEntityException,
} from '@nestjs/common';
import { Response } from 'express';
import { QueryFailedError } from 'typeorm';
import { SentryExceptionCaptured } from '@sentry/nestjs';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  @SentryExceptionCaptured()
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorResponse: Record<string, unknown> = {
      errorCode: 'internal_server_error',
      message: 'An unexpected error occurred',
    };

    if (exception instanceof UnprocessableEntityException) {
      status = HttpStatus.UNPROCESSABLE_ENTITY;
      errorResponse = {
        ...errorResponse,
        errorCode: 'validation_failed',
        message: 'Validation failed',
        fields: (exception.getResponse() as Record<string, string[]>).message,
      };
    } else if (exception instanceof QueryFailedError) {
      this.logger.error('Database query error:', exception.message);
      errorResponse = {
        ...errorResponse,
        errorCode: 'database_error',
        message: 'A database error occurred',
      };
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      errorResponse = exceptionResponse as Record<string, unknown>;
    } else if (exception instanceof Error) {
      this.logger.error('Unhandled error:', exception.message);
      this.logger.error(exception.stack);
    }

    response.status(status).json(errorResponse);
  }
}
