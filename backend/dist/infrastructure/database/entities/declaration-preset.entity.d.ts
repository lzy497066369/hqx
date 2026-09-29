import { BaseEntityModel } from './base.entity';
export type DeclarationPresetType = 'enterprise' | 'flow' | 'material' | 'qualification' | 'score';
export declare class DeclarationPresetEntity extends BaseEntityModel {
    presetType: DeclarationPresetType;
    name: string;
    version: string;
    status: 'draft' | 'published';
    description: null | string;
    payloadJson: string;
}
