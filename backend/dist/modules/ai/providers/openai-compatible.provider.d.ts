import type { AiChatRequest, AiChatResponse, AiChatStreamChunk, AiChatStreamResult } from '../ai.types';
export declare class OpenAiCompatibleProvider {
    private readonly baseUrl;
    private readonly model;
    private readonly timeoutMs;
    private readonly searchTimeoutMs;
    chat(input: AiChatRequest): Promise<AiChatResponse>;
    stream(input: AiChatRequest, onChunk: (chunk: AiChatStreamChunk) => void | Promise<void>): Promise<AiChatStreamResult>;
    private buildHeaders;
    private resolveTimeoutMs;
    private resolveProviderErrorMessage;
    private buildRequestBody;
}
