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
exports.TianyanchaClientService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const crypto_1 = require("crypto");
const tianyancha_log_service_1 = require("./tianyancha-log.service");
let TianyanchaClientService = class TianyanchaClientService {
    constructor(configService, logService) {
        this.configService = configService;
        this.logService = logService;
    }
    async request(options) {
        const baseUrl = this.getRequiredConfig('TIANYANCHA_BASE_URL');
        const token = this.getRequiredConfig('TIANYANCHA_TOKEN');
        const timeoutMs = Number(this.configService.get('TIANYANCHA_TIMEOUT_MS') ?? 8000);
        const apiPath = this.getRequiredConfig(options.pathEnv);
        const method = options.method ?? 'GET';
        const requestUrl = this.buildUrl(baseUrl, apiPath, options.params);
        const maskedHeaders = {
            Authorization: this.maskToken(token),
        };
        const startedAt = Date.now();
        try {
            const response = await fetch(requestUrl, {
                headers: {
                    Authorization: token,
                },
                method,
                signal: AbortSignal.timeout(timeoutMs),
            });
            const responseText = await response.text();
            const responseJson = this.parseJsonOrNull(responseText);
            const tycCode = this.pickString(responseJson, ['error_code', 'code', 'state']);
            const tycMessage = this.pickString(responseJson, ['reason', 'message', 'msg', 'error_msg']);
            const log = await this.logService.createLog({
                apiCode: options.apiCode,
                apiName: options.apiName,
                apiUrl: requestUrl,
                companyName: options.companyName ?? null,
                createdBy: options.actor ?? null,
                creditCode: options.creditCode ?? null,
                durationMs: Date.now() - startedAt,
                httpMethod: method,
                httpStatus: response.status,
                requestHeadersMaskedJson: JSON.stringify(maskedHeaders),
                requestKeyword: options.keyword ?? null,
                requestParamsJson: JSON.stringify(options.params ?? {}),
                responseHash: responseText
                    ? (0, crypto_1.createHash)('sha256').update(responseText).digest('hex')
                    : null,
                responseJson: responseText || null,
                responseStatus: this.resolveResponseStatus(response.ok, responseJson),
                tycCode,
                tycEnterpriseId: options.tycEnterpriseId ?? null,
                tycMessage,
            });
            if (!response.ok) {
                throw new common_1.BadGatewayException(tycMessage || `${options.apiName} 调用失败，HTTP 状态码 ${response.status}`);
            }
            if (this.isFailurePayload(responseJson)) {
                throw new common_1.BadGatewayException(tycMessage || `${options.apiName} 返回失败`);
            }
            return {
                data: (responseJson ?? responseText),
                logId: String(log.id),
            };
        }
        catch (error) {
            const normalizedError = error instanceof Error ? error : new Error(String(error));
            await this.logService.createLog({
                apiCode: options.apiCode,
                apiName: options.apiName,
                apiUrl: requestUrl,
                companyName: options.companyName ?? null,
                createdBy: options.actor ?? null,
                creditCode: options.creditCode ?? null,
                durationMs: Date.now() - startedAt,
                errorMessage: normalizedError.message,
                httpMethod: method,
                requestHeadersMaskedJson: JSON.stringify(maskedHeaders),
                requestKeyword: options.keyword ?? null,
                requestParamsJson: JSON.stringify(options.params ?? {}),
                responseStatus: this.resolveErrorStatus(normalizedError),
                tycEnterpriseId: options.tycEnterpriseId ?? null,
            });
            if (normalizedError instanceof common_1.BadGatewayException) {
                throw normalizedError;
            }
            if (normalizedError.name === 'TimeoutError' || normalizedError.name === 'AbortError') {
                throw new common_1.BadGatewayException(`${options.apiName} 调用超时`);
            }
            throw new common_1.BadGatewayException(`${options.apiName} 调用失败`);
        }
    }
    buildUrl(baseUrl, apiPath, params) {
        const url = new URL(apiPath.replace(/^\//, ''), `${baseUrl.replace(/\/+$/, '')}/`);
        Object.entries(params ?? {}).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                url.searchParams.set(key, value);
            }
        });
        return url.toString();
    }
    getRequiredConfig(key) {
        const value = this.configService.get(key)?.trim();
        if (!value) {
            throw new common_1.InternalServerErrorException(`缺少环境变量 ${key}`);
        }
        return value;
    }
    maskToken(token) {
        if (token.length <= 10) {
            return '******';
        }
        return `${token.slice(0, 6)}******${token.slice(-4)}`;
    }
    parseJsonOrNull(value) {
        if (!value) {
            return null;
        }
        try {
            return JSON.parse(value);
        }
        catch {
            return null;
        }
    }
    resolveResponseStatus(ok, responseJson) {
        if (!ok) {
            return 'http_error';
        }
        if (!responseJson) {
            return 'success';
        }
        if (this.isFailurePayload(responseJson)) {
            return 'failed';
        }
        const result = responseJson.result ?? responseJson.data;
        if (Array.isArray(result) && result.length === 0) {
            return 'empty';
        }
        if (result && typeof result === 'object') {
            const items = result.items;
            if (Array.isArray(items) && items.length === 0) {
                return 'empty';
            }
        }
        return 'success';
    }
    resolveErrorStatus(error) {
        if (error.name === 'TimeoutError' || error.name === 'AbortError') {
            return 'timeout';
        }
        return 'failed';
    }
    isFailurePayload(responseJson) {
        if (!responseJson) {
            return false;
        }
        const code = this.pickString(responseJson, ['error_code', 'code', 'state']);
        if (!code) {
            return false;
        }
        const normalized = code.trim().toLowerCase();
        return !['0', '200', 'ok', 'success'].includes(normalized);
    }
    pickString(target, keys) {
        if (!target) {
            return null;
        }
        for (const key of keys) {
            const value = target[key];
            if (value === undefined || value === null) {
                continue;
            }
            const normalized = String(value).trim();
            if (normalized) {
                return normalized;
            }
        }
        return null;
    }
};
exports.TianyanchaClientService = TianyanchaClientService;
exports.TianyanchaClientService = TianyanchaClientService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        tianyancha_log_service_1.TianyanchaLogService])
], TianyanchaClientService);
