import { BaseEntityModel } from './base.entity';
export declare class ProjectMaterialRequirementItemEntity extends BaseEntityModel {
    requirementId: string;
    moduleKey: string;
    tabKey: string;
    itemName: string;
    requirementDesc: null | string;
    requiredCount: number;
    requiredYears: null | string;
    requiredFields: null | string;
    attachmentRequired: number;
    isRequired: number;
    scoreWeight: number | string;
    sortOrder: number;
    enabled: number;
}
