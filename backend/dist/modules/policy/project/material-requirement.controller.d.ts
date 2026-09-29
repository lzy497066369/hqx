import { ProjectMaterialRequirementInput, ProjectMaterialRequirementItemInput } from './dto';
import { PolicyProjectService } from './project.service';
export declare class ProjectMaterialRequirementController {
    private readonly projectService;
    constructor(projectService: PolicyProjectService);
    getRequirement(id: string): Promise<unknown>;
    saveRequirement(id: string, body: ProjectMaterialRequirementInput): Promise<unknown>;
    createRequirementItem(body: ProjectMaterialRequirementItemInput): Promise<unknown>;
    updateRequirementItem(id: string, body: ProjectMaterialRequirementItemInput): Promise<unknown>;
    deleteRequirementItem(id: string): Promise<null>;
}
