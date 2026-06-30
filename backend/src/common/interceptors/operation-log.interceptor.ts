import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { catchError, Observable, tap, throwError } from 'rxjs';

import { OperationLogRepository } from '../../infrastructure/database/repositories/operation-log.repository';
import { CurrentUser } from '../interfaces/current-user.interface';
import {
  OPERATION_LOG_KEY,
  OperationLogMeta,
} from '../decorators/operation-log.decorator';

type HeaderValue = string | string[] | undefined;

type RequestLike = {
  body?: unknown;
  currentUser?: CurrentUser;
  headers: Record<string, HeaderValue>;
  method?: string;
  originalUrl?: string;
  params?: Record<string, string>;
  query?: Record<string, unknown>;
  url?: string;
};

@Injectable()
export class OperationLogInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly operationLogRepository: OperationLogRepository,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const meta = this.reflector.getAllAndOverride<OperationLogMeta>(
      OPERATION_LOG_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!meta) {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest<RequestLike>();
    const startedAt = Date.now();

    return next.handle().pipe(
      tap((result) => {
        void this.persist(meta, request, result, startedAt, true, null);
      }),
      catchError((error: unknown) => {
        void this.persist(meta, request, null, startedAt, false, error);
        return throwError(() => error);
      }),
    );
  }

  private async persist(
    meta: OperationLogMeta,
    request: RequestLike,
    result: unknown,
    startedAt: number,
    success: boolean,
    error: unknown,
  ): Promise<void> {
    const currentUser = request.currentUser ?? null;
    const unwrappedResult = this.unwrapResult(result);

    try {
      await this.operationLogRepository.createAndSave({
        action: meta.action,
        bizId:
          this.extractBizId(request, unwrappedResult) ??
          currentUser?.id?.toString() ??
          null,
        cost: Date.now() - startedAt,
        errorMessage: success ? null : this.errorMessage(error),
        ip: this.extractIp(request),
        method: request.method ?? null,
        module: meta.module,
        paramsText: this.stringify({
          body: this.redact(request.body),
          params: this.redact(request.params),
          query: this.redact(request.query),
        }),
        realName: currentUser?.realName ?? null,
        requestPath: request.originalUrl ?? request.url ?? null,
        resultText: success ? this.stringify(unwrappedResult) : null,
        success: success ? 1 : 0,
        userAgent: this.headerText(request.headers['user-agent'], 255),
        userId: currentUser?.id?.toString() ?? null,
        userName: currentUser?.username ?? null,
      });
    } catch (saveError) {
      console.error('[OPERATION_LOG_SAVE_FAILED]', saveError);
    }
  }

  private unwrapResult(result: unknown): unknown {
    if (
      result &&
      typeof result === 'object' &&
      'code' in result &&
      'data' in result
    ) {
      return (result as { data?: unknown }).data;
    }

    return result;
  }

  private extractBizId(request: RequestLike, result: unknown): string | null {
    const paramId = request.params?.id;
    if (paramId) {
      return String(paramId);
    }

    if (result && typeof result === 'object') {
      const payload = result as { data?: unknown; id?: unknown };
      if (payload.id !== undefined && payload.id !== null) {
        return String(payload.id);
      }
      if (payload.data && typeof payload.data === 'object') {
        const data = payload.data as { id?: unknown };
        if (data.id !== undefined && data.id !== null) {
          return String(data.id);
        }
      }
    }

    return null;
  }

  private extractIp(request: RequestLike): string | null {
    const forwarded = this.headerText(request.headers['x-forwarded-for'], 64);
    if (forwarded) {
      return forwarded.split(',')[0]?.trim() || null;
    }

    return this.headerText(request.headers['x-real-ip'], 64);
  }

  private redact(value: unknown, depth = 0): unknown {
    if (depth > 2) {
      return '[DepthLimit]';
    }

    if (Array.isArray(value)) {
      return value.map((item) => this.redact(item, depth + 1));
    }

    if (value && typeof value === 'object') {
      return Object.entries(value as Record<string, unknown>).reduce<
        Record<string, unknown>
      >((acc, [key, item]) => {
        if (/password|token|secret/i.test(key)) {
          acc[key] = '[REDACTED]';
          return acc;
        }

        acc[key] = this.redact(item, depth + 1);
        return acc;
      }, {});
    }

    return value;
  }

  private stringify(value: unknown): string | null {
    if (value === null || value === undefined) {
      return null;
    }

    try {
      return this.headerText(JSON.stringify(value), 4000);
    } catch {
      return this.headerText(String(value), 4000);
    }
  }

  private errorMessage(error: unknown): string | null {
    if (error === null || error === undefined) {
      return null;
    }

    if (error instanceof Error) {
      return this.headerText(error.message, 255);
    }

    if (typeof error === 'string') {
      return this.headerText(error, 255);
    }

    return this.headerText(this.safeJson(error), 255);
  }

  private safeJson(value: unknown): string {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }

  private headerText(value: HeaderValue, limit: number): string | null {
    if (value === null || value === undefined) {
      return null;
    }

    const text = Array.isArray(value) ? value.join(',') : String(value);
    return text.length > limit ? text.slice(0, limit) : text;
  }
}
