import { BaseEntityModel } from './base.entity';
export declare class ProjectMaterialRequirementEntity extends BaseEntityModel {
    projectId: string;
    requirementName: string;
    description: null | string;
    version: string;
    enabled: number;
}
