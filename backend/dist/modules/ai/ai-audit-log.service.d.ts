import { Repository } from 'typeorm';
import { AiAuditLogEntity } from '../../infrastructure/database/entities/ai-audit-log.entity';
import type { AiAuditLogItem } from './ai.types';
export declare class AiAuditLogService {
    private readonly auditRepo;
    constructor(auditRepo: Repository<AiAuditLogEntity>);
    record(input: {
        durationMs?: null | number;
        errorMessage?: null | string;
        model?: string;
        prompt: string;
        rawResponse: null | string;
        taskId: string;
        tokenUsage: null | unknown;
    }): Promise<void>;
    list(query: Record<string, string | string[] | undefined>): Promise<{
        items: AiAuditLogItem[];
        total: number;
    }>;
    findByTaskId(taskId: string): Promise<AiAuditLogItem[]>;
    private toItem;
    private getQueryValue;
    private parseJson;
}
