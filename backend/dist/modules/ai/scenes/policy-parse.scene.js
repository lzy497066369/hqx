"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyParseScene = void 0;
const common_1 = require("@nestjs/common");
const ai_gateway_service_1 = require("../ai-gateway.service");
let PolicyParseScene = class PolicyParseScene {
    constructor(aiGateway) {
        this.aiGateway = aiGateway;
    }
    async run(context) {
        const prompt = this.buildPrompt(context);
        const response = await this.aiGateway.chat({
            messages: [
                {
                    content: 'You are an assistant for Chinese enterprise policy operations. Return only valid JSON.',
                    role: 'system',
                },
                {
                    content: prompt,
                    role: 'user',
                },
            ],
            responseFormat: 'json_object',
        });
        const structuredResult = this.parseJsonObject(response.content);
        return {
            confidence: this.normalizeConfidenceLabel(structuredResult.confidence),
            prompt,
            rawResponse: JSON.stringify(response.rawResponse),
            structuredResult,
            summary: this.getStringField(structuredResult, 'summary'),
            tokenUsage: response.tokenUsage,
        };
    }
    buildPrompt(context) {
        return [
            'Parse the following Chinese policy file into a structured JSON object.',
            'The JSON schema must be:',
            '{',
            '  "summary": string,',
            '  "policyName": string,',
            '  "region": string,',
            '  "projectName": string,',
            '  "targetObjects": string[],',
            '  "conditions": string[],',
            '  "materials": string[],',
            '  "startDate": string | null,',
            '  "endDate": string | null,',
            '  "subsidy": string,',
            '  "department": string | null,',
            '  "risks": string[],',
            '  "nextActions": string[],',
            '  "confidence": "low" | "medium" | "high"',
            '}',
            '',
            'Use null or empty arrays when the source text does not contain enough information.',
            'Do not invent facts.',
            '',
            `Business title: ${context.title}`,
            `Business data JSON: ${JSON.stringify(context.data)}`,
        ].join('\n');
    }
    parseJsonObject(value) {
        try {
            const parsed = JSON.parse(value);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                return parsed;
            }
        }
        catch {
        }
        throw new common_1.BadRequestException('AI response is not a valid JSON object');
    }
    getStringField(value, key) {
        const field = value[key];
        return typeof field === 'string' && field.trim() ? field : null;
    }
    normalizeConfidenceLabel(value) {
        const confidence = typeof value === 'string' ? value.trim().toLowerCase() : null;
        return confidence === 'high' || confidence === 'medium' || confidence === 'low'
            ? confidence
            : null;
    }
};
exports.PolicyParseScene = PolicyParseScene;
exports.PolicyParseScene = PolicyParseScene = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ai_gateway_service_1.AiGatewayService])
], PolicyParseScene);
