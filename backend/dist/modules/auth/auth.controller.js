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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const operation_log_decorator_1 = require("../../common/decorators/operation-log.decorator");
const allow_cross_app_token_decorator_1 = require("../../common/decorators/allow-cross-app-token.decorator");
const access_token_guard_1 = require("../../common/guards/access-token.guard");
const cookie_util_1 = require("../../common/utils/cookie.util");
const auth_types_1 = require("./auth.types");
const auth_service_1 = require("./auth.service");
const auth_jwt_service_1 = require("./auth-jwt.service");
const auth_runtime_config_1 = require("./auth-runtime.config");
const login_dto_1 = require("./dto/login.dto");
const login_throttle_service_1 = require("./login-throttle.service");
let AuthController = class AuthController {
    constructor(authService, loginThrottleService, authJwtService) {
        this.authService = authService;
        this.loginThrottleService = loginThrottleService;
        this.authJwtService = authJwtService;
    }
    async login(dto, request, response) {
        const throttleKeys = this.getLoginThrottleKeys(dto, request);
        this.loginThrottleService.assertAllowed(throttleKeys);
        let session;
        try {
            session = await this.authService.login(dto);
        }
        catch (error) {
            if (error instanceof common_1.UnauthorizedException) {
                this.loginThrottleService.recordFailure(throttleKeys);
            }
            throw error;
        }
        this.loginThrottleService.clear(throttleKeys);
        request.currentUser = session.user;
        response.cookie(this.getRefreshCookieName(session.user.portal, session.user.appCode), session.refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            path: '/auth/refresh',
        });
        return {
            accessToken: session.accessToken,
        };
    }
    jwks() {
        return this.authJwtService.getJwks();
    }
    async codes(request) {
        return this.authService.getAccessCodesByUserId(request.currentUser.id, request.currentUser.portal, request.currentUser.appCode);
    }
    userinfo(request) {
        return request.currentUser;
    }
    async refresh(request, cookieHeader, portalHeader, appCodeHeader, response) {
        const cookieName = this.getRefreshCookieName(this.normalizePortal(portalHeader), appCodeHeader);
        const refreshToken = (0, cookie_util_1.readCookie)(cookieHeader, cookieName);
        const session = await this.authService.refresh(refreshToken);
        request.currentUser = session.user;
        response?.cookie(cookieName, session.refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            path: '/auth/refresh',
        });
        return {
            accessToken: session.accessToken,
        };
    }
    async logout(request, cookieHeader, portalHeader, appCodeHeader, response) {
        const accessToken = request.headers.authorization
            ? this.extractBearerToken(request.headers.authorization)
            : null;
        const cookieName = this.getRefreshCookieName(this.normalizePortal(portalHeader), appCodeHeader);
        const refreshToken = (0, cookie_util_1.readCookie)(cookieHeader, cookieName);
        await this.authService.logout(accessToken, refreshToken);
        response?.clearCookie(cookieName, {
            httpOnly: true,
            path: '/auth/refresh',
        });
        return null;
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
    getRefreshCookieName(portal = auth_types_1.DEFAULT_AUTH_PORTAL, appCode) {
        const resolvedAppCode = this.normalizeAppCode(appCode);
        if (resolvedAppCode !== (0, auth_runtime_config_1.resolveAuthRuntimeConfig)().appCode) {
            return `auth_${resolvedAppCode}_${portal}_refresh_token`;
        }
        if (portal === 'client') {
            return (process.env.CLIENT_SESSION_COOKIE_NAME ??
                'new_kjqb_client_refresh_token');
        }
        return (process.env.ADMIN_SESSION_COOKIE_NAME ??
            process.env.SESSION_COOKIE_NAME ??
            'new_kjqb_admin_refresh_token');
    }
    normalizePortal(portal) {
        return portal === 'client' ? 'client' : auth_types_1.DEFAULT_AUTH_PORTAL;
    }
    normalizeAppCode(appCode) {
        const value = appCode?.trim().toLowerCase();
        return value && /^[a-z][a-z0-9_-]{1,63}$/.test(value)
            ? value
            : (0, auth_runtime_config_1.resolveAuthRuntimeConfig)().appCode;
    }
    getLoginThrottleKeys(dto, request) {
        const portal = dto.portal ?? auth_types_1.DEFAULT_AUTH_PORTAL;
        const appCode = this.normalizeAppCode(dto.appCode);
        const account = dto.username.trim().toLowerCase();
        const forwardedFor = request.headers['x-forwarded-for'];
        const forwardedIp = Array.isArray(forwardedFor)
            ? forwardedFor[0]
            : forwardedFor?.split(',')[0];
        const ip = forwardedIp?.trim() || request.ip || request.socket.remoteAddress || 'unknown';
        return [
            `account:${appCode}:${portal}:${account}`,
            `ip:${appCode}:${portal}:${ip}`,
        ];
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('login'),
    (0, operation_log_decorator_1.OperationLog)({ module: '认证', action: '登录' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Get)('jwks.json'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "jwks", null);
__decorate([
    (0, common_1.Get)('codes'),
    (0, allow_cross_app_token_decorator_1.AllowCrossAppToken)(),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "codes", null);
__decorate([
    (0, common_1.Get)('userinfo'),
    (0, allow_cross_app_token_decorator_1.AllowCrossAppToken)(),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "userinfo", null);
__decorate([
    (0, common_1.Post)('refresh'),
    (0, operation_log_decorator_1.OperationLog)({ module: '认证', action: '刷新令牌' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('cookie')),
    __param(2, (0, common_1.Headers)('x-portal')),
    __param(3, (0, common_1.Headers)('x-app-code')),
    __param(4, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, operation_log_decorator_1.OperationLog)({ module: '认证', action: '退出登录' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('cookie')),
    __param(2, (0, common_1.Headers)('x-portal')),
    __param(3, (0, common_1.Headers)('x-app-code')),
    __param(4, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        login_throttle_service_1.LoginThrottleService,
        auth_jwt_service_1.AuthJwtService])
], AuthController);
