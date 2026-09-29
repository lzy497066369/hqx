"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const database_module_1 = require("../../infrastructure/database/database.module");
const memory_session_store_1 = require("../../infrastructure/cache/memory-session.store");
const redis_client_service_1 = require("../../infrastructure/cache/redis-client.service");
const redis_session_store_1 = require("../../infrastructure/cache/redis-session.store");
const access_token_guard_1 = require("../../common/guards/access-token.guard");
const permission_guard_1 = require("../../common/guards/permission.guard");
const portal_guard_1 = require("../../common/guards/portal.guard");
const iam_company_scope_service_1 = require("../../common/auth/iam-company-scope.service");
const auth_controller_1 = require("./auth.controller");
const auth_jwt_service_1 = require("./auth-jwt.service");
const auth_service_1 = require("./auth.service");
const login_throttle_service_1 = require("./login-throttle.service");
const session_store_port_1 = require("./session-store.port");
const auth_runtime_config_1 = require("./auth-runtime.config");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [database_module_1.DatabaseModule],
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_service_1.AuthService,
            auth_jwt_service_1.AuthJwtService,
            login_throttle_service_1.LoginThrottleService,
            access_token_guard_1.AccessTokenGuard,
            memory_session_store_1.MemorySessionStore,
            redis_session_store_1.RedisSessionStore,
            permission_guard_1.PermissionGuard,
            portal_guard_1.PortalGuard,
            iam_company_scope_service_1.IamCompanyScopeService,
            {
                provide: session_store_port_1.SessionStore,
                inject: [
                    memory_session_store_1.MemorySessionStore,
                    redis_session_store_1.RedisSessionStore,
                    redis_client_service_1.RedisClientService,
                    auth_jwt_service_1.AuthJwtService,
                ],
                useFactory: (memorySessionStore, redisSessionStore, redisClient, jwtService) => {
                    const { sessionStore, tokenMode } = (0, auth_runtime_config_1.resolveAuthRuntimeConfig)();
                    if (tokenMode !== 'legacy' && sessionStore !== 'redis') {
                        throw new Error('AUTH_TOKEN_MODE=jwt or dual requires AUTH_SESSION_STORE=redis');
                    }
                    if (sessionStore === 'redis') {
                        if (!redisClient.isEnabled()) {
                            throw new Error('AUTH_SESSION_STORE=redis requires REDIS_ENABLED=true');
                        }
                        if (tokenMode !== 'legacy') {
                            jwtService.assertReady();
                        }
                        return redisSessionStore;
                    }
                    return memorySessionStore;
                },
            },
        ],
        exports: [
            auth_service_1.AuthService,
            auth_jwt_service_1.AuthJwtService,
            access_token_guard_1.AccessTokenGuard,
            iam_company_scope_service_1.IamCompanyScopeService,
            permission_guard_1.PermissionGuard,
            portal_guard_1.PortalGuard,
            session_store_port_1.SessionStore,
        ],
    })
], AuthModule);
