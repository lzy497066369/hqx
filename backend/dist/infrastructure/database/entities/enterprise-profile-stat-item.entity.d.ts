import { BaseEntityModel } from './base.entity';
export declare class EnterpriseProfileStatItemEntity extends BaseEntityModel {
    statId: string;
    enterpriseId: string;
    moduleKey: string;
    tabKey: string;
    moduleName: string;
    itemName: string;
    recordCount: number;
    attachmentCount: number;
    requiredMinCount: number;
    isCompleted: number;
    missingFields: null | string;
    score: number | string;
    summary: null | string;
}
