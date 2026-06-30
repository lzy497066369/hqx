import { CurrentUser } from './current-user.interface';

export interface SessionRecord {
  accessToken: string;
  createdAt: string;
  expiresAt: string;
  refreshToken: string;
  user: CurrentUser;
}
