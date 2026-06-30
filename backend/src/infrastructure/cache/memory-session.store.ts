import { Injectable } from '@nestjs/common';

import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { SessionRecord } from '../../common/interfaces/session-record.interface';
import { createToken, formatExpiryDate } from '../../common/utils/token.util';
import { SessionStore } from '../../modules/auth/session-store.port';

type SessionIndex = {
  refreshToken: string;
  session: SessionRecord;
};

@Injectable()
export class MemorySessionStore implements SessionStore {
  private readonly accessTokenMap = new Map<string, SessionIndex>();
  private readonly refreshTokenMap = new Map<string, SessionIndex>();

  createSession(user: CurrentUser): SessionRecord {
    const session: SessionRecord = {
      accessToken: createToken('atk'),
      createdAt: new Date().toISOString(),
      expiresAt: formatExpiryDate(24 * 60),
      refreshToken: createToken('rtk'),
      user,
    };

    const index: SessionIndex = {
      refreshToken: session.refreshToken,
      session,
    };

    this.accessTokenMap.set(session.accessToken, index);
    this.refreshTokenMap.set(session.refreshToken, index);
    return session;
  }

  findByAccessToken(accessToken: string): SessionRecord | null {
    return this.accessTokenMap.get(accessToken)?.session ?? null;
  }

  findByRefreshToken(refreshToken: string): SessionRecord | null {
    return this.refreshTokenMap.get(refreshToken)?.session ?? null;
  }

  revokeByAccessToken(accessToken: string): void {
    const current = this.accessTokenMap.get(accessToken);
    if (!current) {
      return;
    }

    this.accessTokenMap.delete(accessToken);
    this.refreshTokenMap.delete(current.refreshToken);
  }

  revokeByRefreshToken(refreshToken: string): void {
    const current = this.refreshTokenMap.get(refreshToken);
    if (!current) {
      return;
    }

    this.refreshTokenMap.delete(refreshToken);
    this.accessTokenMap.delete(current.session.accessToken);
  }

  rotateSession(refreshToken: string): SessionRecord | null {
    const current = this.findByRefreshToken(refreshToken);
    if (!current) {
      return null;
    }

    this.revokeByRefreshToken(refreshToken);
    return this.createSession(current.user);
  }
}
