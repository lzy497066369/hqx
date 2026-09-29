export declare const DEFAULT_AUTH_APP_CODE = "kjqb";
export type AuthTokenMode = 'dual' | 'jwt' | 'legacy';
export type AuthSessionStore = 'memory' | 'redis';
export interface AuthRuntimeConfig {
    appCode: string;
    sessionStore: AuthSessionStore;
    ssoEnabled: boolean;
    tokenMode: AuthTokenMode;
}
export declare function resolveAuthRuntimeConfig(environment?: NodeJS.ProcessEnv): AuthRuntimeConfig;
