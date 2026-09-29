import { DeclarationSchemeInput, PolicyProjectInput } from './dto';
import { PolicyProjectService } from './project.service';
export declare class PolicyProjectController {
    private readonly projectService;
    constructor(projectService: PolicyProjectService);
    list(query: Record<string, string | string[] | undefined>): Promise<unknown>;
    detail(id: string): Promise<unknown>;
    create(body: PolicyProjectInput): Promise<unknown>;
    update(id: string, body: PolicyProjectInput): Promise<unknown>;
    enable(id: string): Promise<unknown>;
    disable(id: string): Promise<unknown>;
    listDeclarationSchemes(id: string): Promise<unknown>;
    saveDeclarationScheme(id: string, body: DeclarationSchemeInput): Promise<{
        capabilities: {
            exportPackage: boolean;
            gaoxinScore: boolean;
            score: boolean;
        };
        effectiveEndDate: null | string;
        effectiveStartDate: null | string;
        flowTemplate: unknown;
        flowPresetId: null | string;
        id: string;
        materialRules: unknown;
        materialPresetId: null | string;
        projectId: string;
        qualificationRules: unknown;
        qualificationPresetId: null | string;
        regionId: null | string;
        schemeName: string;
        scoreRules: unknown;
        scorePresetId: null | string;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
    updateDeclarationScheme(id: string, body: DeclarationSchemeInput): Promise<{
        capabilities: {
            exportPackage: boolean;
            gaoxinScore: boolean;
            score: boolean;
        };
        effectiveEndDate: null | string;
        effectiveStartDate: null | string;
        flowTemplate: unknown;
        flowPresetId: null | string;
        id: string;
        materialRules: unknown;
        materialPresetId: null | string;
        projectId: string;
        qualificationRules: unknown;
        qualificationPresetId: null | string;
        regionId: null | string;
        schemeName: string;
        scoreRules: unknown;
        scorePresetId: null | string;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
    publishDeclarationScheme(id: string): Promise<{
        capabilities: {
            exportPackage: boolean;
            gaoxinScore: boolean;
            score: boolean;
        };
        effectiveEndDate: null | string;
        effectiveStartDate: null | string;
        flowTemplate: unknown;
        flowPresetId: null | string;
        id: string;
        materialRules: unknown;
        materialPresetId: null | string;
        projectId: string;
        qualificationRules: unknown;
        qualificationPresetId: null | string;
        regionId: null | string;
        schemeName: string;
        scoreRules: unknown;
        scorePresetId: null | string;
        status: "draft" | "published";
        updateTime: string;
        version: string;
    }>;
    remove(id: string): Promise<null>;
}
