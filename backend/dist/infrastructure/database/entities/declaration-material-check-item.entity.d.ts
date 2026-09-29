import { BaseEntityModel } from './base.entity';
export declare class DeclarationMaterialCheckItemEntity extends BaseEntityModel {
    checkId: string;
    requirementItemId: null | string;
    moduleKey: string;
    tabKey: string;
    itemName: string;
    requiredCount: number;
    matchedCount: number;
    matchedRecordIds: null | string;
    missingFields: null | string;
    attachmentMissing: number;
    checkStatus: string;
    suggestion: null | string;
    score: number | string;
}
