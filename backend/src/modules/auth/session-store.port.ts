import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { SessionRecord } from '../../common/interfaces/session-record.interface';

export abstract class SessionStore {
  abstract createSession(user: CurrentUser): SessionRecord;
  abstract findByAccessToken(accessToken: string): SessionRecord | null;
  abstract findByRefreshToken(refreshToken: string): SessionRecord | null;
  abstract revokeByAccessToken(accessToken: string): void;
  abstract revokeByRefreshToken(refreshToken: string): void;
  abstract rotateSession(refreshToken: string): SessionRecord | null;
}
