import { BaseEntityModel } from './base.entity';
export declare class CrmExecutionOrderSyncRecordEntity extends BaseEntityModel {
    sourceRequestId: string;
    sourceRecordId: null | string;
    sourceUpdatedAt: Date | null;
    sourceVersion: null | string;
    eventType: string;
    orderNo: string;
    companyName: string;
    contractNo: null | string;
    contractReviewStatus: null | string;
    executionOrderName: string;
    isCarriedForward: null | string;
    executionDepartment: null | string;
    accountManagerName: null | string;
    productManagerName: null | string;
    enterpriseId: null | string;
    enterpriseName: null | string;
    recognizedProjectCodes: null | string;
    intellectualPropertyCount: null | number;
    declarationIdsJson: null | string;
    payloadJson: string;
    processStatus: string;
    failureReason: null | string;
    retryCount: number;
    lastProcessedAt: Date | null;
}
