import { Repository } from 'typeorm';
import { DeclarationPresetEntity, type DeclarationPresetType } from '../../../infrastructure/database/entities/declaration-preset.entity';
import { DeclarationPresetInput } from './dto';
export declare class DeclarationPresetService {
    private readonly presetRepo;
    constructor(presetRepo: Repository<DeclarationPresetEntity>);
    list(type?: string): Promise<{
        createTime: string;
        description: string | null;
        id: string;
        name: string;
        payload: unknown;
        presetType: DeclarationPresetType;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }[]>;
    create(input: DeclarationPresetInput): Promise<{
        createTime: string;
        description: string | null;
        id: string;
        name: string;
        payload: unknown;
        presetType: DeclarationPresetType;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
    update(id: string, input: DeclarationPresetInput): Promise<{
        createTime: string;
        description: string | null;
        id: string;
        name: string;
        payload: unknown;
        presetType: DeclarationPresetType;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
    publish(id: string): Promise<{
        createTime: string;
        description: string | null;
        id: string;
        name: string;
        payload: unknown;
        presetType: DeclarationPresetType;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
    private normalizeName;
    private normalizePayload;
    private validatePayload;
    private validateQualificationPayload;
    private validateMaterialPayload;
    private validateScorePayload;
    private isValidDate;
    private parseFlowDate;
    private normalizeType;
    private normalizeVersion;
    private requirePreset;
    private toItem;
    private parsePayload;
}
