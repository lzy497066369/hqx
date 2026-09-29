"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenAiCompatibleProvider = void 0;
const common_1 = require("@nestjs/common");
let OpenAiCompatibleProvider = class OpenAiCompatibleProvider {
    constructor() {
        this.baseUrl = process.env.AI_BASE_URL?.replace(/\/$/, '') ||
            'https://api.xiaomimimo.com/v1';
        this.model = process.env.AI_MODEL || 'mimo-v2.5-pro';
        this.timeoutMs = Number(process.env.AI_TIMEOUT_MS ?? 60_000);
        this.searchTimeoutMs = Number(process.env.AI_SEARCH_TIMEOUT_MS ?? 1_200_000);
    }
    async chat(input) {
        const apiKey = process.env.AI_API_KEY;
        if (!apiKey) {
            throw new common_1.InternalServerErrorException('AI_API_KEY is not configured');
        }
        const timeoutMs = this.resolveTimeoutMs(input);
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const response = await fetch(`${this.baseUrl}/chat/completions`, {
                body: JSON.stringify(this.buildRequestBody(input)),
                headers: this.buildHeaders(apiKey),
                method: 'POST',
                signal: controller.signal,
            });
            const rawText = await response.text();
            if (!response.ok) {
                throw new common_1.InternalServerErrorException(`AI provider request failed: ${response.status} ${rawText}`);
            }
            const raw = JSON.parse(rawText);
            const content = raw.choices?.[0]?.message?.content;
            if (!content) {
                throw new common_1.InternalServerErrorException('AI provider response is empty');
            }
            return {
                content,
                model: raw.model || input.model || this.model,
                rawResponse: raw,
                tokenUsage: raw.usage ?? null,
            };
        }
        catch (error) {
            if (error instanceof common_1.InternalServerErrorException) {
                throw error;
            }
            const message = this.resolveProviderErrorMessage(error, timeoutMs);
            throw new common_1.InternalServerErrorException(`AI provider request failed: ${message}`);
        }
        finally {
            clearTimeout(timeout);
        }
    }
    async stream(input, onChunk) {
        const apiKey = process.env.AI_API_KEY;
        if (!apiKey) {
            throw new common_1.InternalServerErrorException('AI_API_KEY is not configured');
        }
        const timeoutMs = this.resolveTimeoutMs(input);
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), timeoutMs);
        try {
            const response = await fetch(`${this.baseUrl}/chat/completions`, {
                body: JSON.stringify({ ...this.buildRequestBody(input), stream: true }),
                headers: this.buildHeaders(apiKey),
                method: 'POST',
                signal: controller.signal,
            });
            if (!response.ok) {
                const rawText = await response.text();
                throw new common_1.InternalServerErrorException(`AI provider request failed: ${response.status} ${rawText}`);
            }
            const reader = response.body?.getReader();
            if (!reader) {
                throw new common_1.InternalServerErrorException('AI provider stream is empty');
            }
            const decoder = new TextDecoder();
            let buffer = '';
            let content = '';
            let model = input.model || this.model;
            let tokenUsage = null;
            const rawChunks = [];
            while (true) {
                const { done, value } = await reader.read();
                if (done) {
                    buffer += decoder.decode(new Uint8Array(0), { stream: false });
                    break;
                }
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split(/\r?\n/);
                buffer = lines.pop() ?? '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed.startsWith('data:')) {
                        continue;
                    }
                    const data = trimmed.slice(5).trim();
                    if (!data || data === '[DONE]') {
                        continue;
                    }
                    const raw = JSON.parse(data);
                    rawChunks.push(raw);
                    if (raw.model) {
                        model = raw.model;
                    }
                    if (raw.usage) {
                        tokenUsage = raw.usage;
                    }
                    const deltaContent = raw.choices?.[0]?.delta?.content;
                    if (deltaContent) {
                        content += deltaContent;
                        await onChunk({ content: deltaContent, rawChunk: raw });
                    }
                    else {
                        await onChunk({ rawChunk: raw });
                    }
                }
            }
            if (!content) {
                throw new common_1.InternalServerErrorException('AI provider response is empty');
            }
            return {
                content,
                model,
                rawChunks,
                tokenUsage,
            };
        }
        catch (error) {
            if (error instanceof common_1.InternalServerErrorException) {
                throw error;
            }
            const message = this.resolveProviderErrorMessage(error, timeoutMs);
            throw new common_1.InternalServerErrorException(`AI provider request failed: ${message}`);
        }
        finally {
            clearTimeout(timeout);
        }
    }
    buildHeaders(apiKey) {
        return {
            'Content-Type': 'application/json',
            'api-key': apiKey,
        };
    }
    resolveTimeoutMs(input) {
        const enableSearch = input.extraBody?.enable_search === true;
        if (enableSearch) {
            return Math.max(this.timeoutMs, this.searchTimeoutMs);
        }
        return this.timeoutMs;
    }
    resolveProviderErrorMessage(error, timeoutMs) {
        if (error instanceof Error && error.name === 'AbortError') {
            return `request timed out after ${timeoutMs}ms`;
        }
        return error instanceof Error ? error.message : String(error);
    }
    buildRequestBody(input) {
        const { enable_search: enableSearch, ...extraBody } = input.extraBody ?? {};
        return {
            messages: input.messages,
            model: input.model || this.model,
            ...(input.responseFormat === 'json_object'
                ? { response_format: { type: 'json_object' } }
                : {}),
            ...extraBody,
            ...(enableSearch
                ? {
                    tool_choice: 'auto',
                    tools: [
                        {
                            force_search: true,
                            limit: 5,
                            max_keyword: 3,
                            type: 'web_search',
                        },
                    ],
                }
                : {}),
            thinking: extraBody.thinking &&
                typeof extraBody.thinking === 'object' &&
                !Array.isArray(extraBody.thinking)
                ? extraBody.thinking
                : { type: 'disabled' },
            temperature: 0.2,
        };
    }
};
exports.OpenAiCompatibleProvider = OpenAiCompatibleProvider;
exports.OpenAiCompatibleProvider = OpenAiCompatibleProvider = __decorate([
    (0, common_1.Injectable)()
], OpenAiCompatibleProvider);
