import { BaseEntityModel } from './base.entity';
export declare class CrmIntegrationInboundRequestEntity extends BaseEntityModel {
    clientId: string;
    keyId: string;
    requestType: 'contract' | 'execution_order';
    sourceRequestId: string;
    sourceRequestHash: string;
    bodyHash: string;
    requestJson: string;
    requestIp: null | string;
    processStatus: 'accepted' | 'failed' | 'processing' | 'skipped' | 'success';
    failureReason: null | string;
    syncRecordType: null | 'contract' | 'execution_order';
    syncRecordId: null | string;
    processedAt: Date | null;
}
