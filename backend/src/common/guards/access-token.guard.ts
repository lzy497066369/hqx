import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { SessionStore } from '../../modules/auth/session-store.port';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(@Inject(SessionStore) private readonly sessionStore: SessionStore) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<{
      currentUser?: unknown;
      headers: Record<string, string | undefined>;
    }>();
    const accessToken = this.extractBearerToken(request.headers.authorization);

    if (!accessToken) {
      throw new UnauthorizedException('缺少访问令牌');
    }

    const session = this.sessionStore.findByAccessToken(accessToken);
    if (!session) {
      throw new UnauthorizedException('访问令牌无效或已过期');
    }

    request.currentUser = session.user;
    return true;
  }

  private extractBearerToken(authorization?: string): string | null {
    if (!authorization) {
      return null;
    }

    const [scheme, token] = authorization.split(' ');
    if (scheme !== 'Bearer' || !token) {
      return null;
    }

    return token;
  }
}
