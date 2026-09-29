import type { CurrentUser } from '../../common/interfaces/current-user.interface';
export interface AuthJwtClaims {
    app_code: string;
    aud: string;
    exp: number;
    iat: number;
    iss: string;
    jti: string;
    portal?: string;
    sub: string;
}
export declare class AuthJwtService {
    private readonly runtime;
    private readonly config;
    private privateKey;
    private publicKey;
    shouldIssue(): boolean;
    assertReady(): void;
    issueAccessToken(user: CurrentUser, sessionId: string): string;
    verifyAccessToken(token: string, expectedAppCode?: string | null): AuthJwtClaims;
    getJwks(): {
        keys: Array<Record<string, string>>;
    };
    private getPrivateKey;
    private getPublicKey;
    private encode;
}
