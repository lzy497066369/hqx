import { BaseEntityModel } from './base.entity';
export declare class EnterpriseProfileStatEntity extends BaseEntityModel {
    enterpriseId: string;
    totalModules: number;
    completedModules: number;
    totalRecords: number;
    attachmentRecords: number;
    missingModules: null | string;
    completenessRate: number | string;
    healthScore: number | string;
    summaryJson: null | string;
    calculatedAt: Date;
}
