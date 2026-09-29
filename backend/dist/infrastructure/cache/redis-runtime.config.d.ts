export interface RedisRuntimeConfig {
    connectTimeoutMs: number;
    enabled: boolean;
    keyPrefix: string;
    url?: string;
}
export declare function resolveRedisRuntimeConfig(environment?: NodeJS.ProcessEnv): RedisRuntimeConfig;
