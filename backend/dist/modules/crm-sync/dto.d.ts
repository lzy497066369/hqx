export type CrmSyncEventType = 'cancelled' | 'created' | 'updated';
export declare class CrmContractSyncInput {
    sourceRequestId: string;
    sourceRecordId?: string;
    sourceUpdatedAt?: string;
    sourceVersion?: string;
    eventType?: CrmSyncEventType;
    companyName: string;
    sequenceNo?: string;
    contractNo?: string;
    customerContractNo?: string;
    vendorName?: string;
    contractName?: string;
    accountManagerName?: string;
}
export declare class CrmExecutionOrderSyncInput {
    sourceRequestId: string;
    sourceRecordId?: string;
    sourceUpdatedAt?: string;
    sourceVersion?: string;
    eventType?: CrmSyncEventType;
    orderNo: string;
    companyName: string;
    executionOrderName: string;
    contractNo?: string;
    contractReviewStatus?: string;
    isCarriedForward?: string;
    executionDepartment?: string;
    accountManagerName?: string;
    productManagerName?: string;
}
export declare class CreateCrmIntegrationClientInput {
    name: string;
    appId?: string;
    allowedIpCidrs?: string;
    rateLimitPerMinute?: number;
}
export declare class CreateCrmIntegrationKeyInput {
    keyId?: string;
    scopes?: string;
    expiresAt?: string;
}
