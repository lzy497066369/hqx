import type { Response } from 'express';
import type { CurrentUser } from '../../common/interfaces/current-user.interface';
import { AiService } from './ai.service';
import { CreateAiChatTestDto, CreateAiTaskDto, UpdateAiResultStatusDto } from './dto';
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    createTask(body: CreateAiTaskDto, currentUser: CurrentUser): Promise<unknown>;
    chatTest(body: CreateAiChatTestDto, currentUser: CurrentUser): Promise<unknown>;
    chatTestStream(body: CreateAiChatTestDto, currentUser: CurrentUser, response: Response): Promise<void>;
    searchHealthCheck(currentUser: CurrentUser): Promise<unknown>;
    listTasks(query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<unknown>;
    getTask(id: string): Promise<unknown>;
    listAuditLogs(query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<unknown>;
    getStatsSummary(currentUser: CurrentUser): Promise<unknown>;
    confirmResult(id: string, _body: UpdateAiResultStatusDto, currentUser: CurrentUser): Promise<unknown>;
    rejectResult(id: string, _body: UpdateAiResultStatusDto, currentUser: CurrentUser): Promise<unknown>;
}
