import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { SessionStore } from '../../modules/auth/session-store.port';

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(
    @Inject(SessionStore) private readonly sessionStore: SessionStore,
  ) {}

  canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    const request = context.switchToHttp().getRequest<{
      currentUser?: unknown;
      headers: Record<string, string | undefined>;
      method?: string;
      originalUrl?: string;
      query?: Record<string, string | string[] | undefined>;
      url?: string;
    }>();
    const headerToken = this.extractBearerToken(request.headers.authorization);
    const queryToken = this.extractQueryToken(request.query?.access_token);
    if (!headerToken && queryToken && !this.canUseQueryToken(request)) {
      throw new ForbiddenException('Query access tokens are not allowed for this route');
    }
    const accessToken = headerToken ?? queryToken;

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

  private canUseQueryToken(request: {
    method?: string;
    originalUrl?: string;
    url?: string;
  }): boolean {
    if ((request.method ?? '').toUpperCase() !== 'GET') {
      return false;
    }

    const path = (request.originalUrl ?? request.url ?? '').split('?')[0];
    return [
      /^\/upload\/stream\//,
      /^\/client\/enterprise\/materials\/[^/]+\/preview$/,
      /^\/client\/enterprise-records\/[^/]+\/[^/]+\/[^/]+\/file$/,
      /^\/client\/enterprise-media\/(?:certificate|photo)\/[^/]+\/file$/,
      /^\/policy\/collect-runs\/[^/]+\/progress-stream$/,
    ].some((pattern) => pattern.test(path));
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

  private extractQueryToken(value?: string | string[]): string | null {
    const token = Array.isArray(value) ? value[0] : value;
    return token?.trim() || null;
  }
}
