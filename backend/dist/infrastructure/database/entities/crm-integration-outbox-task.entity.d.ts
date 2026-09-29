import { BaseEntityModel } from './base.entity';
export declare class CrmIntegrationOutboxTaskEntity extends BaseEntityModel {
    inboundRequestId: string;
    requestType: 'contract' | 'execution_order';
    status: 'completed' | 'failed' | 'pending' | 'processing' | 'retry';
    attemptCount: number;
    availableAt: Date;
    lockedAt: Date | null;
    completedAt: Date | null;
    lastError: null | string;
}
