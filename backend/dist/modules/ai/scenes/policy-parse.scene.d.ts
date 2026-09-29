import { AiGatewayService } from '../ai-gateway.service';
import type { AiSceneContext, AiSceneRunResult } from '../ai.types';
export declare class PolicyParseScene {
    private readonly aiGateway;
    constructor(aiGateway: AiGatewayService);
    run(context: AiSceneContext): Promise<AiSceneRunResult>;
    private buildPrompt;
    private parseJsonObject;
    private getStringField;
    private normalizeConfidenceLabel;
}
