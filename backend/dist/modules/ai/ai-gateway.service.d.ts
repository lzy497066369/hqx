import type { AiChatRequest, AiChatResponse, AiChatStreamChunk, AiChatStreamResult } from './ai.types';
import { OpenAiCompatibleProvider } from './providers/openai-compatible.provider';
export declare class AiGatewayService {
    private readonly provider;
    constructor(provider: OpenAiCompatibleProvider);
    chat(input: AiChatRequest): Promise<AiChatResponse>;
    stream(input: AiChatRequest, onChunk: (chunk: AiChatStreamChunk) => void | Promise<void>): Promise<AiChatStreamResult>;
}
