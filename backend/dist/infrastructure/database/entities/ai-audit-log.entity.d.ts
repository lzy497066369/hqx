import { BaseEntityModel } from './base.entity';
export declare class AiAuditLogEntity extends BaseEntityModel {
    taskId: string;
    provider: string;
    model: string;
    prompt: string;
    rawResponse: string | null;
    tokenUsage: string | null;
    durationMs: number | null;
    errorMessage: string | null;
    cost: null | string;
}
