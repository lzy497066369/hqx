import type { Request } from 'express';
import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { AiService } from '../../ai/ai.service';
import { RegionPolicyFileInput } from './dto';
import { RegionPolicyFileService } from './file.service';
export declare class RegionPolicyFileController {
    private readonly aiService;
    private readonly fileService;
    constructor(aiService: AiService, fileService: RegionPolicyFileService);
    list(request: Request, query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<unknown>;
    getDefaults(query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<unknown>;
    parseDraftByAi(body: RegionPolicyFileInput, currentUser: CurrentUser): Promise<unknown>;
    detail(request: Request, id: string, currentUser: CurrentUser): Promise<unknown>;
    create(request: Request, body: RegionPolicyFileInput, currentUser: CurrentUser): Promise<unknown>;
    update(request: Request, id: string, body: RegionPolicyFileInput, currentUser: CurrentUser): Promise<unknown>;
    publish(request: Request, id: string, currentUser: CurrentUser): Promise<unknown>;
    archive(request: Request, id: string, currentUser: CurrentUser): Promise<unknown>;
    expire(request: Request, id: string, currentUser: CurrentUser): Promise<unknown>;
    markIncomplete(request: Request, id: string, currentUser: CurrentUser): Promise<unknown>;
    remove(id: string, currentUser: CurrentUser): Promise<null>;
}
