"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveAuthJwtConfig = resolveAuthJwtConfig;
function resolveAuthJwtConfig(environment = process.env) {
    return {
        issuer: environment.AUTH_JWT_ISSUER?.trim() || 'kjqb-auth',
        keyId: environment.AUTH_JWT_KEY_ID?.trim() || 'kjqb-auth-2026-01',
        privateKey: normalizeKey(environment.AUTH_JWT_PRIVATE_KEY),
        publicKey: normalizeKey(environment.AUTH_JWT_PUBLIC_KEY),
    };
}
function normalizeKey(value) {
    const key = value?.trim();
    return key ? key.replace(/\\n/g, '\n') : undefined;
}
