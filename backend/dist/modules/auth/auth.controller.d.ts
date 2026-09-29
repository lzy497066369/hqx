import { Request, Response } from 'express';
import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { AuthService } from './auth.service';
import { AuthJwtService } from './auth-jwt.service';
import { LoginDto } from './dto/login.dto';
import { LoginThrottleService } from './login-throttle.service';
export declare class AuthController {
    private readonly authService;
    private readonly loginThrottleService;
    private readonly authJwtService;
    constructor(authService: AuthService, loginThrottleService: LoginThrottleService, authJwtService: AuthJwtService);
    login(dto: LoginDto, request: Request & {
        currentUser?: CurrentUser;
    }, response: Response): Promise<{
        accessToken: string;
    }>;
    jwks(): {
        keys: Array<Record<string, string>>;
    };
    codes(request: Request & {
        currentUser?: CurrentUser;
    }): Promise<string[]>;
    userinfo(request: Request & {
        currentUser?: CurrentUser;
    }): CurrentUser | undefined;
    refresh(request: Request & {
        currentUser?: CurrentUser;
    }, cookieHeader?: string, portalHeader?: string, appCodeHeader?: string, response?: Response): Promise<{
        accessToken: string;
    }>;
    logout(request: Request & {
        currentUser?: CurrentUser;
    }, cookieHeader?: string, portalHeader?: string, appCodeHeader?: string, response?: Response): Promise<null>;
    private extractBearerToken;
    private getRefreshCookieName;
    private normalizePortal;
    private normalizeAppCode;
    private getLoginThrottleKeys;
}
