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
exports.RedisSessionStore = void 0;
const common_1 = require("@nestjs/common");
const token_util_1 = require("../../common/utils/token.util");
const auth_jwt_service_1 = require("../../modules/auth/auth-jwt.service");
const redis_client_service_1 = require("./redis-client.service");
const node_crypto_1 = require("node:crypto");
const ACCESS_TOKEN_TTL_MINUTES = 2 * 60;
const REFRESH_TOKEN_TTL_MINUTES = 7 * 24 * 60;
const ACCESS_KEY_PREFIX = 'session:access:';
const REFRESH_KEY_PREFIX = 'session:refresh:';
let RedisSessionStore = class RedisSessionStore {
    constructor(redisClient, jwtService) {
        this.redisClient = redisClient;
        this.jwtService = jwtService;
    }
    async createSession(user) {
        const sessionId = (0, node_crypto_1.randomUUID)();
        const session = {
            accessToken: '',
            createdAt: new Date().toISOString(),
            expiresAt: (0, token_util_1.formatExpiryDate)(ACCESS_TOKEN_TTL_MINUTES),
            refreshExpiresAt: (0, token_util_1.formatExpiryDate)(REFRESH_TOKEN_TTL_MINUTES),
            refreshToken: (0, token_util_1.createToken)('rtk'),
            sessionId,
            user,
        };
        session.accessToken = this.jwtService.shouldIssue()
            ? this.jwtService.issueAccessToken(user, sessionId)
            : (0, token_util_1.createToken)('atk');
        const client = await this.redisClient.getClient();
        const payload = JSON.stringify(session);
        const accessTtlMs = this.ttlMilliseconds(session.expiresAt);
        const refreshTtlMs = this.ttlMilliseconds(session.refreshExpiresAt);
        const pipeline = client.multi();
        pipeline.set(this.accessKey(session.accessToken), payload, 'PX', accessTtlMs);
        pipeline.set(this.refreshKey(session.refreshToken), payload, 'PX', refreshTtlMs);
        const results = await pipeline.exec();
        const commandError = results?.find(([error]) => error)?.[0];
        if (commandError) {
            throw commandError;
        }
        return session;
    }
    async findByAccessToken(accessToken) {
        const client = await this.redisClient.getClient();
        return this.readSession(await client.get(this.accessKey(accessToken)), accessToken, 'accessToken');
    }
    async findByRefreshToken(refreshToken) {
        const client = await this.redisClient.getClient();
        return this.readSession(await client.get(this.refreshKey(refreshToken)), refreshToken, 'refreshToken');
    }
    async revokeByAccessToken(accessToken) {
        const client = await this.redisClient.getClient();
        const session = this.readSession(await client.get(this.accessKey(accessToken)), accessToken, 'accessToken');
        if (!session)
            return;
        await client.del(this.accessKey(session.accessToken), this.refreshKey(session.refreshToken));
    }
    async revokeByRefreshToken(refreshToken) {
        const client = await this.redisClient.getClient();
        const session = this.readSession(await client.get(this.refreshKey(refreshToken)), refreshToken, 'refreshToken');
        if (!session)
            return;
        await client.del(this.accessKey(session.accessToken), this.refreshKey(session.refreshToken));
    }
    async rotateSession(refreshToken) {
        const client = await this.redisClient.getClient();
        const session = this.readSession(await client.getdel(this.refreshKey(refreshToken)), refreshToken, 'refreshToken');
        if (!session)
            return null;
        await client.del(this.accessKey(session.accessToken));
        return this.createSession(session.user);
    }
    accessKey(accessToken) {
        return `${ACCESS_KEY_PREFIX}${accessToken}`;
    }
    refreshKey(refreshToken) {
        return `${REFRESH_KEY_PREFIX}${refreshToken}`;
    }
    readSession(payload, token, tokenField) {
        if (!payload)
            return null;
        try {
            const session = JSON.parse(payload);
            return session[tokenField] === token && session.user ? session : null;
        }
        catch {
            return null;
        }
    }
    ttlMilliseconds(expiresAt) {
        return Math.max(1, Date.parse(expiresAt) - Date.now());
    }
};
exports.RedisSessionStore = RedisSessionStore;
exports.RedisSessionStore = RedisSessionStore = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [redis_client_service_1.RedisClientService,
        auth_jwt_service_1.AuthJwtService])
], RedisSessionStore);
