import { BaseEntityModel } from './base.entity';
export declare class DeclarationMaterialCheckEntity extends BaseEntityModel {
    enterpriseId: string;
    projectId: string;
    declarationId: null | string;
    requirementId: string;
    checkStatus: string;
    totalItems: number;
    passedItems: number;
    missingItems: number;
    readinessScore: number | string;
    riskLevel: string;
    summaryJson: null | string;
    checkedAt: Date;
}
