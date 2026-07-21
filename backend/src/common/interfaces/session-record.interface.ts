import { CurrentUser } from './current-user.interface';

export interface SessionRecord {
  accessToken: string;
  createdAt: string;
  expiresAt: string;
  refreshExpiresAt: string;
  refreshToken: string;
  user: CurrentUser;
}
