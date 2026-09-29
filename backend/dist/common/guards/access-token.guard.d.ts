import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { SessionStore } from '../../modules/auth/session-store.port';
import { AuthJwtService } from '../../modules/auth/auth-jwt.service';
export declare class AccessTokenGuard implements CanActivate {
    private readonly sessionStore;
    private readonly jwtService;
    private readonly reflector?;
    constructor(sessionStore: SessionStore, jwtService: AuthJwtService, reflector?: Reflector | undefined);
    canActivate(context: ExecutionContext): Promise<boolean>;
    private canUseQueryToken;
    private extractBearerToken;
    private extractQueryToken;
}
