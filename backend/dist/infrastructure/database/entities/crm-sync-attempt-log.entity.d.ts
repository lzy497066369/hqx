import { BaseEntityModel } from './base.entity';
export declare class CrmSyncAttemptLogEntity extends BaseEntityModel {
    recordType: 'contract' | 'execution_order';
    recordId: string;
    attemptType: 'automatic' | 'retry';
    status: 'success' | 'failed' | 'skipped';
    operatorName: null | string;
    resultJson: null | string;
    failureReason: null | string;
}
