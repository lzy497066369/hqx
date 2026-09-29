"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemorySessionStore = void 0;
const common_1 = require("@nestjs/common");
const token_util_1 = require("../../common/utils/token.util");
const ACCESS_TOKEN_TTL_MINUTES = 2 * 60;
const REFRESH_TOKEN_TTL_MINUTES = 7 * 24 * 60;
let MemorySessionStore = class MemorySessionStore {
    constructor() {
        this.accessTokenMap = new Map();
        this.refreshTokenMap = new Map();
    }
    async createSession(user) {
        const session = {
            accessToken: (0, token_util_1.createToken)('atk'),
            createdAt: new Date().toISOString(),
            expiresAt: (0, token_util_1.formatExpiryDate)(ACCESS_TOKEN_TTL_MINUTES),
            refreshExpiresAt: (0, token_util_1.formatExpiryDate)(REFRESH_TOKEN_TTL_MINUTES),
            refreshToken: (0, token_util_1.createToken)('rtk'),
            user,
        };
        const index = {
            refreshToken: session.refreshToken,
            session,
        };
        this.accessTokenMap.set(session.accessToken, index);
        this.refreshTokenMap.set(session.refreshToken, index);
        return session;
    }
    async findByAccessToken(accessToken) {
        const current = this.accessTokenMap.get(accessToken);
        if (!current) {
            return null;
        }
        if (this.isExpired(current.session.expiresAt)) {
            await this.revokeByAccessToken(accessToken);
            return null;
        }
        return current.session;
    }
    async findByRefreshToken(refreshToken) {
        const current = this.refreshTokenMap.get(refreshToken);
        if (!current) {
            return null;
        }
        if (this.isExpired(current.session.refreshExpiresAt)) {
            await this.revokeByRefreshToken(refreshToken);
            return null;
        }
        return current.session;
    }
    async revokeByAccessToken(accessToken) {
        const current = this.accessTokenMap.get(accessToken);
        if (!current) {
            return;
        }
        this.accessTokenMap.delete(accessToken);
        this.refreshTokenMap.delete(current.refreshToken);
    }
    async revokeByRefreshToken(refreshToken) {
        const current = this.refreshTokenMap.get(refreshToken);
        if (!current) {
            return;
        }
        this.refreshTokenMap.delete(refreshToken);
        this.accessTokenMap.delete(current.session.accessToken);
    }
    async rotateSession(refreshToken) {
        const current = await this.findByRefreshToken(refreshToken);
        if (!current) {
            return null;
        }
        await this.revokeByRefreshToken(refreshToken);
        return this.createSession(current.user);
    }
    isExpired(value) {
        return !Number.isFinite(Date.parse(value)) || Date.parse(value) <= Date.now();
    }
};
exports.MemorySessionStore = MemorySessionStore;
exports.MemorySessionStore = MemorySessionStore = __decorate([
    (0, common_1.Injectable)()
], MemorySessionStore);
