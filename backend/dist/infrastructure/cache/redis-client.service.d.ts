import { OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';
export type RedisHealthStatus = 'disabled' | 'ok' | 'unavailable';
export declare class RedisClientService implements OnModuleDestroy {
    private connectionPromise;
    private readonly client;
    private readonly config;
    constructor();
    isEnabled(): boolean;
    getClient(): Promise<Redis>;
    ping(): Promise<RedisHealthStatus>;
    onModuleDestroy(): Promise<void>;
    private ensureConnected;
}
