import { BaseEntityModel } from './base.entity';
export declare class ClientDeclarationEntity extends BaseEntityModel {
    declarationNo: string;
    enterpriseId: string;
    enterpriseName: string;
    projectId: string;
    projectName: string;
    policyType: null | string;
    policyFileIds: null | string;
    declarationRegionId: null | string;
    schemeId: null | string;
    schemeVersion: null | string;
    status: string;
    currentNodeName: null | string;
    progress: number;
    deadline: Date | null;
    missingMaterialCount: number;
    rejectedReason: null | string;
    submitTime: Date | null;
    snapshotJson: null | string;
}
