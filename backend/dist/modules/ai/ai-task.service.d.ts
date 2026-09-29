import { Repository } from 'typeorm';
import { AiAuditLogEntity } from '../../infrastructure/database/entities/ai-audit-log.entity';
import { AiResultEntity } from '../../infrastructure/database/entities/ai-result.entity';
import { AiTaskEntity } from '../../infrastructure/database/entities/ai-task.entity';
import type { AiStatsSummary, AiTaskItem } from './ai.types';
import { AiAuditLogService } from './ai-audit-log.service';
export declare class AiTaskService {
    private readonly taskRepo;
    private readonly resultRepo;
    private readonly auditRepo;
    private readonly auditLogService;
    constructor(taskRepo: Repository<AiTaskEntity>, resultRepo: Repository<AiResultEntity>, auditRepo: Repository<AiAuditLogEntity>, auditLogService: AiAuditLogService);
    createTask(input: {
        bizId: string;
        bizType: string;
        createdBy?: null | number | string;
        scene: string;
    }): AiTaskEntity;
    saveTask(task: AiTaskEntity): Promise<AiTaskEntity>;
    getTaskOrThrow(id: string): Promise<AiTaskEntity>;
    list(query: Record<string, string | string[] | undefined>): Promise<{
        items: AiTaskItem[];
        total: number;
    }>;
    getStatsSummary(): Promise<AiStatsSummary>;
    toItem(task: AiTaskEntity, includeAuditLogs?: boolean): Promise<AiTaskItem>;
    private toResultItem;
    private parseJson;
    private getQueryValue;
    private resolveTotalTokens;
    private buildDailyStats;
}
