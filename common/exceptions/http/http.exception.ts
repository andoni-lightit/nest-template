import { HttpException as NestHttpException } from '@nestjs/common';

export abstract class HttpException extends NestHttpException {
  protected readonly statusCode: number;
  protected readonly errorCode: string;
  protected readonly errorData?: Record<string, any>;

  constructor(
    status: number = 500,
    errorCode: string,
    message?: string,
    data?: Record<string, any>,
    headers?: Record<string, string>,
  ) {
    super(
      {
        errorCode,
        message: message || '',
        ...data,
      },
      status,
      { cause: new Error(errorCode), ...headers },
    );
    this.statusCode = status;
    this.errorCode = errorCode;
    this.errorData = data;
  }

  getStatusCode(): number {
    return this.statusCode;
  }

  getErrorCode(): string {
    return this.errorCode;
  }

  getErrorData(): Record<string, any> | undefined {
    return this.errorData;
  }
}
