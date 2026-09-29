import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { SystemOperationLogService } from './operation-log.service';
export declare class SystemOperationLogController {
    private readonly operationLogService;
    constructor(operationLogService: SystemOperationLogService);
    list(user: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<unknown>;
}
