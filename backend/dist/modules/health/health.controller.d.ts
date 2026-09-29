import { RedisClientService } from '../../infrastructure/cache/redis-client.service';
export declare class HealthController {
    private readonly redisClient;
    constructor(redisClient: RedisClientService);
    health(): {
        status: string;
        uptime: number;
        version: string;
    };
    redis(): Promise<{
        status: "ok" | "disabled";
    }>;
}
