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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccessTokenGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const allow_cross_app_token_decorator_1 = require("../decorators/allow-cross-app-token.decorator");
const session_store_port_1 = require("../../modules/auth/session-store.port");
const auth_jwt_service_1 = require("../../modules/auth/auth-jwt.service");
const auth_runtime_config_1 = require("../../modules/auth/auth-runtime.config");
let AccessTokenGuard = class AccessTokenGuard {
    constructor(sessionStore, jwtService, reflector) {
        this.sessionStore = sessionStore;
        this.jwtService = jwtService;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const headerToken = this.extractBearerToken(request.headers.authorization);
        const queryToken = this.extractQueryToken(request.query?.access_token);
        if (!headerToken && queryToken && !this.canUseQueryToken(request)) {
            throw new common_1.ForbiddenException('Query access tokens are not allowed for this route');
        }
        const accessToken = headerToken ?? queryToken;
        if (!accessToken) {
            throw new common_1.UnauthorizedException('缺少访问令牌');
        }
        const tokenMode = (0, auth_runtime_config_1.resolveAuthRuntimeConfig)().tokenMode;
        const looksLikeJwt = accessToken.split('.').length === 3;
        const allowCrossAppToken = this.reflector?.getAllAndOverride(allow_cross_app_token_decorator_1.ALLOW_CROSS_APP_TOKEN_KEY, [
            context.getHandler(),
            context.getClass(),
        ]) ?? false;
        if (tokenMode === 'jwt' && !looksLikeJwt) {
            throw new common_1.UnauthorizedException('访问令牌格式无效');
        }
        if (tokenMode !== 'legacy' && looksLikeJwt) {
            this.jwtService.verifyAccessToken(accessToken, allowCrossAppToken ? null : (0, auth_runtime_config_1.resolveAuthRuntimeConfig)().appCode);
        }
        const session = await this.sessionStore.findByAccessToken(accessToken);
        if (!session) {
            throw new common_1.UnauthorizedException('访问令牌无效或已过期');
        }
        if (!allowCrossAppToken &&
            session.user.appCode &&
            session.user.appCode !== (0, auth_runtime_config_1.resolveAuthRuntimeConfig)().appCode) {
            throw new common_1.UnauthorizedException('访问令牌不属于当前系统');
        }
        request.currentUser = session.user;
        return true;
    }
    canUseQueryToken(request) {
        if ((request.method ?? '').toUpperCase() !== 'GET') {
            return false;
        }
        const path = (request.originalUrl ?? request.url ?? '').split('?')[0];
        return [
            /^\/upload\/stream\//,
            /^\/client\/enterprise\/materials\/[^/]+\/preview$/,
            /^\/client\/enterprise-records\/[^/]+\/[^/]+\/[^/]+\/file$/,
            /^\/client\/enterprise-media\/(?:certificate|photo)\/[^/]+\/file$/,
            /^\/policy\/collect-runs\/[^/]+\/progress-stream$/,
        ].some((pattern) => pattern.test(path));
    }
    extractBearerToken(authorization) {
        if (!authorization) {
            return null;
        }
        const [scheme, token] = authorization.split(' ');
        if (scheme !== 'Bearer' || !token) {
            return null;
        }
        return token;
    }
    extractQueryToken(value) {
        const token = Array.isArray(value) ? value[0] : value;
        return token?.trim() || null;
    }
};
exports.AccessTokenGuard = AccessTokenGuard;
exports.AccessTokenGuard = AccessTokenGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(session_store_port_1.SessionStore)),
    __metadata("design:paramtypes", [session_store_port_1.SessionStore,
        auth_jwt_service_1.AuthJwtService,
        core_1.Reflector])
], AccessTokenGuard);
