import { Repository } from 'typeorm';
import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { OperationLogEntity } from '../../../infrastructure/database/entities/operation-log.entity';
type OperationLogItem = {
    action: string;
    bizId: string | null;
    cost: number;
    createTime: string;
    errorMessage: string | null;
    id: string;
    ip: string | null;
    method: string | null;
    module: string;
    paramsText: string | null;
    realName: string | null;
    requestPath: string | null;
    resultText: string | null;
    success: number;
    updateTime: string;
    userId: string | null;
    userName: string | null;
};
export declare class SystemOperationLogService {
    private readonly operationLogRepo;
    constructor(operationLogRepo: Repository<OperationLogEntity>);
    list(query: Record<string, string | string[] | undefined>, currentUser?: CurrentUser): Promise<{
        items: OperationLogItem[];
        total: number;
    }>;
    private isProjectTeacherScoped;
    private toItem;
    private getQueryValue;
    private parseQuery;
    private parseSuccess;
    private normalizeQueryText;
    private getBoundaryTime;
}
export {};
