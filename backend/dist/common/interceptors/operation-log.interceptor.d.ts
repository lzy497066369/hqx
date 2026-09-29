import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { OperationLogRepository } from '../../infrastructure/database/repositories/operation-log.repository';
export declare class OperationLogInterceptor implements NestInterceptor {
    private readonly reflector;
    private readonly operationLogRepository;
    constructor(reflector: Reflector, operationLogRepository: OperationLogRepository);
    intercept(context: ExecutionContext, next: CallHandler): Observable<unknown>;
    private inferMeta;
    private shouldAutoLog;
    private inferModule;
    private inferAction;
    private normalizePath;
    private persist;
    private unwrapResult;
    private extractBizId;
    private extractIp;
    private redact;
    private stringify;
    private errorMessage;
    private safeJson;
    private headerText;
    private extractUserName;
}
