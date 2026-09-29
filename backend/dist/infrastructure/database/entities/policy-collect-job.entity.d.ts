import { BaseEntityModel } from './base.entity';
export declare class PolicyCollectJobEntity extends BaseEntityModel {
    name: string;
    projectId: string;
    projectName: string;
    regionId: null | string;
    regionName: string;
    regionScope: string;
    policyCategory: string;
    keywords: null | string;
    departmentName: null | string;
    officialDomainRules: null | string;
    cronExpression: null | string;
    enabled: number;
    lastRunAt: Date | null;
    nextRunAt: Date | null;
    createdBy: null | string;
    ownerUserId: null | string;
    ownerName: null | string;
}
