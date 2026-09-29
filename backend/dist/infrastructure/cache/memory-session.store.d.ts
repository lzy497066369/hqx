import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { SessionRecord } from '../../common/interfaces/session-record.interface';
import { SessionStore } from '../../modules/auth/session-store.port';
export declare class MemorySessionStore implements SessionStore {
    private readonly accessTokenMap;
    private readonly refreshTokenMap;
    createSession(user: CurrentUser): Promise<SessionRecord>;
    findByAccessToken(accessToken: string): Promise<SessionRecord | null>;
    findByRefreshToken(refreshToken: string): Promise<SessionRecord | null>;
    revokeByAccessToken(accessToken: string): Promise<void>;
    revokeByRefreshToken(refreshToken: string): Promise<void>;
    rotateSession(refreshToken: string): Promise<SessionRecord | null>;
    private isExpired;
}
