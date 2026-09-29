import { BaseEntityModel } from './base.entity';
export declare class DeclarationSchemeEntity extends BaseEntityModel {
    projectId: string;
    regionId: null | string;
    schemeName: string;
    version: string;
    status: 'draft' | 'published';
    effectiveStartDate: Date | null;
    effectiveEndDate: Date | null;
    enterprisePresetId: null | string;
    enterprisePresetJson: null | string;
    qualificationPresetId: null | string;
    qualificationRulesJson: null | string;
    materialPresetId: null | string;
    materialRulesJson: null | string;
    scorePresetId: null | string;
    scoreRulesJson: null | string;
    flowPresetId: null | string;
    flowTemplateJson: null | string;
    capabilitiesJson: null | string;
}
