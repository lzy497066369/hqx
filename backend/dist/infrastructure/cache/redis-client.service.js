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
exports.RedisClientService = void 0;
const common_1 = require("@nestjs/common");
const ioredis_1 = require("ioredis");
const redis_runtime_config_1 = require("./redis-runtime.config");
let RedisClientService = class RedisClientService {
    constructor() {
        this.config = (0, redis_runtime_config_1.resolveRedisRuntimeConfig)();
        if (!this.config.enabled)
            return;
        if (!this.config.url) {
            throw new Error('REDIS_ENABLED requires REDIS_URL or REDIS_HOST');
        }
        this.client = new ioredis_1.default(this.config.url, {
            connectTimeout: this.config.connectTimeoutMs,
            enableOfflineQueue: false,
            keyPrefix: this.config.keyPrefix,
            lazyConnect: true,
            maxRetriesPerRequest: 1,
            retryStrategy: (attempt) => Math.min(attempt * 200, 2_000),
        });
    }
    isEnabled() {
        return this.config.enabled;
    }
    async getClient() {
        if (!this.client) {
            throw new Error('Redis is disabled');
        }
        await this.ensureConnected();
        return this.client;
    }
    async ping() {
        if (!this.client)
            return 'disabled';
        try {
            await this.ensureConnected();
            return (await this.client.ping()) === 'PONG' ? 'ok' : 'unavailable';
        }
        catch {
            return 'unavailable';
        }
    }
    async onModuleDestroy() {
        if (!this.client)
            return;
        try {
            await this.client.quit();
        }
        catch {
            this.client.disconnect();
        }
    }
    async ensureConnected() {
        if (!this.client || this.client.status === 'ready')
            return;
        if (!this.connectionPromise) {
            this.connectionPromise = this.client
                .connect()
                .then(() => undefined)
                .finally(() => {
                this.connectionPromise = undefined;
            });
        }
        await this.connectionPromise;
    }
};
exports.RedisClientService = RedisClientService;
exports.RedisClientService = RedisClientService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], RedisClientService);
