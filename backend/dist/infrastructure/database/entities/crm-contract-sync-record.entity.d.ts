import { BaseEntityModel } from './base.entity';
export declare class CrmContractSyncRecordEntity extends BaseEntityModel {
    sourceRequestId: string;
    sourceRecordId: null | string;
    sourceUpdatedAt: Date | null;
    sourceVersion: null | string;
    eventType: string;
    sequenceNo: null | string;
    contractNo: null | string;
    customerContractNo: null | string;
    vendorName: null | string;
    contractName: null | string;
    accountManagerName: null | string;
    companyName: string;
    enterpriseId: null | string;
    enterpriseName: null | string;
    importResultJson: null | string;
    payloadJson: string;
    processStatus: string;
    failureReason: null | string;
    retryCount: number;
    lastProcessedAt: Date | null;
}
