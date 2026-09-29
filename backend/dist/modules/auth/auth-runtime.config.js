"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_AUTH_APP_CODE = void 0;
exports.resolveAuthRuntimeConfig = resolveAuthRuntimeConfig;
exports.DEFAULT_AUTH_APP_CODE = 'kjqb';
const ENABLED_VALUES = new Set(['1', 'on', 'true', 'yes']);
const TOKEN_MODES = new Set(['dual', 'jwt', 'legacy']);
const SESSION_STORES = new Set(['memory', 'redis']);
function resolveAuthRuntimeConfig(environment = process.env) {
    const configuredMode = environment.AUTH_TOKEN_MODE?.trim().toLowerCase();
    const configuredSessionStore = environment.AUTH_SESSION_STORE?.trim().toLowerCase();
    return {
        appCode: environment.AUTH_APP_CODE?.trim() || exports.DEFAULT_AUTH_APP_CODE,
        sessionStore: SESSION_STORES.has(configuredSessionStore)
            ? configuredSessionStore
            : 'memory',
        ssoEnabled: ENABLED_VALUES.has(environment.AUTH_SSO_ENABLED?.trim().toLowerCase() ?? ''),
        tokenMode: TOKEN_MODES.has(configuredMode)
            ? configuredMode
            : 'legacy',
    };
}
