import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { SessionRecord } from '../../common/interfaces/session-record.interface';
import { SessionStore } from '../../modules/auth/session-store.port';
import { AuthJwtService } from '../../modules/auth/auth-jwt.service';
import { RedisClientService } from './redis-client.service';
export declare class RedisSessionStore implements SessionStore {
    private readonly redisClient;
    private readonly jwtService;
    constructor(redisClient: RedisClientService, jwtService: AuthJwtService);
    createSession(user: CurrentUser): Promise<SessionRecord>;
    findByAccessToken(accessToken: string): Promise<SessionRecord | null>;
    findByRefreshToken(refreshToken: string): Promise<SessionRecord | null>;
    revokeByAccessToken(accessToken: string): Promise<void>;
    revokeByRefreshToken(refreshToken: string): Promise<void>;
    rotateSession(refreshToken: string): Promise<SessionRecord | null>;
    private accessKey;
    private refreshKey;
    private readSession;
    private ttlMilliseconds;
}
