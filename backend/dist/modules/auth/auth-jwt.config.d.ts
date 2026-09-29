export interface AuthJwtConfig {
    issuer: string;
    keyId: string;
    privateKey?: string;
    publicKey?: string;
}
export declare function resolveAuthJwtConfig(environment?: NodeJS.ProcessEnv): AuthJwtConfig;
