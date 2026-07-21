import { Injectable, InternalServerErrorException } from '@nestjs/common';

import type {
  AiChatRequest,
  AiChatResponse,
  AiChatStreamChunk,
  AiChatStreamResult,
} from '../ai.types';

interface OpenAiCompatibleChatChoice {
  message?: {
    content?: string;
  };
}

interface OpenAiCompatibleChatResponse {
  choices?: OpenAiCompatibleChatChoice[];
  model?: string;
  usage?: unknown;
}

interface OpenAiCompatibleChatStreamChunk {
  choices?: Array<{
    delta?: {
      content?: string;
    };
  }>;
  model?: string;
  usage?: unknown;
}

@Injectable()
export class OpenAiCompatibleProvider {
  private readonly baseUrl =
    process.env.AI_BASE_URL?.replace(/\/$/, '') ||
    'https://api.xiaomimimo.com/v1';
  private readonly model = process.env.AI_MODEL || 'mimo-v2.5-pro';
  private readonly timeoutMs = Number(process.env.AI_TIMEOUT_MS ?? 60_000);
  private readonly searchTimeoutMs = Number(
    process.env.AI_SEARCH_TIMEOUT_MS ?? 1_200_000,
  );

  async chat(input: AiChatRequest): Promise<AiChatResponse> {
    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) {
      throw new InternalServerErrorException('AI_API_KEY is not configured');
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
        throw new InternalServerErrorException(
          `AI provider request failed: ${response.status} ${rawText}`,
        );
      }

      const raw = JSON.parse(rawText) as OpenAiCompatibleChatResponse;
      const content = raw.choices?.[0]?.message?.content;
      if (!content) {
        throw new InternalServerErrorException('AI provider response is empty');
      }

      return {
        content,
        model: raw.model || input.model || this.model,
        rawResponse: raw,
        tokenUsage: raw.usage ?? null,
      };
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }
      const message = this.resolveProviderErrorMessage(error, timeoutMs);
      throw new InternalServerErrorException(
        `AI provider request failed: ${message}`,
      );
    } finally {
      clearTimeout(timeout);
    }
  }

  async stream(
    input: AiChatRequest,
    onChunk: (chunk: AiChatStreamChunk) => void | Promise<void>,
  ): Promise<AiChatStreamResult> {
    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) {
      throw new InternalServerErrorException('AI_API_KEY is not configured');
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
        throw new InternalServerErrorException(
          `AI provider request failed: ${response.status} ${rawText}`,
        );
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new InternalServerErrorException('AI provider stream is empty');
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let content = '';
      let model = input.model || this.model;
      let tokenUsage: null | unknown = null;
      const rawChunks: unknown[] = [];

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

          const raw = JSON.parse(data) as OpenAiCompatibleChatStreamChunk;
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
          } else {
            await onChunk({ rawChunk: raw });
          }
        }
      }

      if (!content) {
        throw new InternalServerErrorException('AI provider response is empty');
      }

      return {
        content,
        model,
        rawChunks,
        tokenUsage,
      };
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }
      const message = this.resolveProviderErrorMessage(error, timeoutMs);
      throw new InternalServerErrorException(
        `AI provider request failed: ${message}`,
      );
    } finally {
      clearTimeout(timeout);
    }
  }

  private buildHeaders(apiKey: string) {
    return {
      'Content-Type': 'application/json',
      'api-key': apiKey,
    };
  }

  private resolveTimeoutMs(input: AiChatRequest): number {
    const enableSearch = input.extraBody?.enable_search === true;
    if (enableSearch) {
      return Math.max(this.timeoutMs, this.searchTimeoutMs);
    }
    return this.timeoutMs;
  }

  private resolveProviderErrorMessage(error: unknown, timeoutMs: number): string {
    if (error instanceof Error && error.name === 'AbortError') {
      return `request timed out after ${timeoutMs}ms`;
    }
    return error instanceof Error ? error.message : String(error);
  }

  private buildRequestBody(input: AiChatRequest): Record<string, unknown> {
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
      thinking:
        extraBody.thinking &&
        typeof extraBody.thinking === 'object' &&
        !Array.isArray(extraBody.thinking)
          ? extraBody.thinking
          : { type: 'disabled' },
      temperature: 0.2,
    };
  }
}
