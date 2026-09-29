"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IamCompanyScopeService = void 0;
const common_1 = require("@nestjs/common");
let IamCompanyScopeService = class IamCompanyScopeService {
    constructor() {
        this.cache = new Map();
    }
    isEnabled() {
        return false;
    }
    async getCompanyScopes(user) {
        if (!this.isEnabled())
            return [];
        const accessToken = user.iamAccessToken;
        if (!accessToken) {
            throw new common_1.ServiceUnavailableException('IAM company scope token is unavailable');
        }
        const cacheKey = `${process.env.IAM_APP_CODE ?? ''}:${user.id}`;
        const cached = this.cache.get(cacheKey);
        if (cached && cached.expiresAt > Date.now())
            return cached.scopes;
        const baseUrl = (process.env.IAM_CONTEXT_URL ?? process.env.IAM_ISSUER ?? '').replace(/\/$/u, '');
        const appCode = process.env.IAM_APP_CODE ?? '';
        if (!baseUrl || !appCode) {
            throw new common_1.ServiceUnavailableException('IAM company scope endpoint is not configured');
        }
        let response;
        try {
            response = await this.fetchWithTimeout(`${baseUrl}/iam/me/apps/${encodeURIComponent(appCode)}/companies`, {
                headers: { authorization: `Bearer ${accessToken}` },
            });
        }
        catch {
            throw new common_1.ServiceUnavailableException('IAM company scope is unavailable');
        }
        if (!response.ok) {
            throw new common_1.ServiceUnavailableException('IAM company scope is unavailable');
        }
        let body;
        try {
            body = await response.json();
        }
        catch {
            throw new common_1.ServiceUnavailableException('IAM company scope response is invalid');
        }
        if (!Array.isArray(body)) {
            throw new common_1.ServiceUnavailableException('IAM company scope response is invalid');
        }
        const expectedSourceSystem = process.env.IAM_COMPANY_SOURCE_SYSTEM ?? process.env.DB_DATABASE ?? '';
        const scopes = body.flatMap((item) => {
            if (!item || typeof item !== 'object')
                return [];
            const company = item;
            const iamCompanyId = company.id?.trim();
            const sourceCompanyId = company.sourceCompanyId?.trim();
            const sourceSystem = company.sourceSystem?.trim();
            if (!iamCompanyId || !sourceCompanyId || !sourceSystem || (expectedSourceSystem && sourceSystem !== expectedSourceSystem))
                return [];
            return [{
                    dataScope: company.dataScope === 'all' ? 'all' : 'assigned',
                    iamCompanyId,
                    isDefault: Boolean(company.isDefault),
                    relationType: company.relationType?.trim() || 'employee',
                    sourceCompanyId,
                    sourceSystem,
                }];
        });
        this.cache.set(cacheKey, {
            expiresAt: Date.now() + Number(process.env.IAM_COMPANY_SCOPE_CACHE_TTL_MS ?? 30_000),
            scopes,
        });
        return scopes;
    }
    async getScopedEnterpriseIds(user) {
        const scopes = await this.getCompanyScopes(user);
        if (scopes.some((scope) => scope.dataScope === 'all'))
            return null;
        return new Set(scopes.map((scope) => scope.sourceCompanyId));
    }
    async setDefaultCompany(user, sourceCompanyId) {
        if (!this.isEnabled())
            return;
        const accessToken = user.iamAccessToken;
        if (!accessToken) {
            throw new common_1.ServiceUnavailableException('IAM company scope token is unavailable');
        }
        const target = (await this.getCompanyScopes(user)).find((scope) => scope.sourceCompanyId === sourceCompanyId);
        if (!target) {
            throw new common_1.ForbiddenException('Current user is not authorized for this company');
        }
        const baseUrl = (process.env.IAM_CONTEXT_URL ?? process.env.IAM_ISSUER ?? '').replace(/\/$/u, '');
        const appCode = process.env.IAM_APP_CODE ?? '';
        if (!baseUrl || !appCode) {
            throw new common_1.ServiceUnavailableException('IAM company scope endpoint is not configured');
        }
        let response;
        try {
            response = await this.fetchWithTimeout(`${baseUrl}/iam/me/apps/${encodeURIComponent(appCode)}/companies/${encodeURIComponent(target.iamCompanyId)}/default`, {
                headers: { authorization: `Bearer ${accessToken}` },
                method: 'PUT',
            });
        }
        catch {
            throw new common_1.ServiceUnavailableException('IAM company scope is unavailable');
        }
        if (response.status === 401 || response.status === 403) {
            throw new common_1.ForbiddenException('Current user is not authorized for this company');
        }
        if (!response.ok) {
            throw new common_1.ServiceUnavailableException('IAM company scope is unavailable');
        }
        this.cache.delete(`${process.env.IAM_APP_CODE ?? ''}:${user.id}`);
    }
    getPrimedCompanyScopes(userId) {
        const cacheKey = `${process.env.IAM_APP_CODE ?? ''}:${userId}`;
        const cached = this.cache.get(cacheKey);
        if (!cached || cached.expiresAt <= Date.now()) {
            throw new common_1.ServiceUnavailableException('IAM company scope is unavailable');
        }
        return cached.scopes;
    }
    async fetchWithTimeout(input, init) {
        const controller = new AbortController();
        const timeoutMs = Number(process.env.IAM_CONTEXT_TIMEOUT_MS ?? 5000);
        const timer = setTimeout(() => controller.abort(), Number.isFinite(timeoutMs) && timeoutMs > 0 ? timeoutMs : 5000);
        try {
            return await fetch(input, { ...init, signal: controller.signal });
        }
        finally {
            clearTimeout(timer);
        }
    }
};
exports.IamCompanyScopeService = IamCompanyScopeService;
exports.IamCompanyScopeService = IamCompanyScopeService = __decorate([
    (0, common_1.Injectable)()
], IamCompanyScopeService);
