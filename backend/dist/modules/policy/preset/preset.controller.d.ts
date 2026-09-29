import { DeclarationPresetInput } from './dto';
import { DeclarationPresetService } from './preset.service';
export declare class DeclarationPresetController {
    private readonly presetService;
    constructor(presetService: DeclarationPresetService);
    list(type?: string): Promise<{
        createTime: string;
        description: string | null;
        id: string;
        name: string;
        payload: unknown;
        presetType: import("../../../infrastructure/database/entities/declaration-preset.entity").DeclarationPresetType;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }[]>;
    create(body: DeclarationPresetInput): Promise<{
        createTime: string;
        description: string | null;
        id: string;
        name: string;
        payload: unknown;
        presetType: import("../../../infrastructure/database/entities/declaration-preset.entity").DeclarationPresetType;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
    update(id: string, body: DeclarationPresetInput): Promise<{
        createTime: string;
        description: string | null;
        id: string;
        name: string;
        payload: unknown;
        presetType: import("../../../infrastructure/database/entities/declaration-preset.entity").DeclarationPresetType;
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
        presetType: import("../../../infrastructure/database/entities/declaration-preset.entity").DeclarationPresetType;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
}
