import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { map } from 'rxjs/operators';

@Injectable()
export class PaginationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    return next.handle().pipe(
      map((response) => {
        // already paginated response
        if (response?.meta && response?.data) {
          return response;
        }

        // fallback wrap
        return {
          data: response,
          meta: {
            timestamp: new Date().toISOString(),
          },
        };
      }),
    );
  }
}
