import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SKIP_TRANSFORM_KEY } from '@/apps/api/src/decorators/skip-transform.decorator';
import {
  PaginationMeta,
  PaginatedResult,
  PaginatedData,
} from '@/common/types/pagination.types';

export interface Response<T> {
  data: T;
  meta?: PaginationMeta;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  constructor(private reflector: Reflector) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    const skipTransform = this.reflector.getAllAndOverride<boolean>(
      SKIP_TRANSFORM_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (skipTransform) {
      return next.handle() as Observable<Response<T>>;
    }

    return next.handle().pipe(
      map((response: unknown): Response<T> => {
        if (this.isPaginatedResponse(response)) {
          return {
            data: response.data as T,
            meta: response.meta,
          };
        }

        return { data: response as T };
      }),
    );
  }

  private isPaginatedResponse(
    response: unknown,
  ): response is PaginatedData<T> | PaginatedResult<T> {
    if (!response || typeof response !== 'object') {
      return false;
    }

    const obj = response as Record<string, unknown>;

    if (!('data' in obj) || !('meta' in obj)) {
      return false;
    }

    const meta = obj.meta as Record<string, unknown> | null;

    return (
      meta !== null &&
      typeof meta === 'object' &&
      typeof meta.lastPage === 'number' &&
      typeof meta.perPage === 'number' &&
      typeof meta.total === 'number'
    );
  }
}
