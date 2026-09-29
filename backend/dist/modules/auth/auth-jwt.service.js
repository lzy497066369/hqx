"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthJwtService = void 0;
const node_crypto_1 = require("node:crypto");
const common_1 = require("@nestjs/common");
const auth_runtime_config_1 = require("./auth-runtime.config");
const auth_jwt_config_1 = require("./auth-jwt.config");
const ACCESS_TOKEN_TTL_SECONDS = 2 * 60 * 60;
let AuthJwtService = class AuthJwtService {
    constructor() {
        this.runtime = (0, auth_runtime_config_1.resolveAuthRuntimeConfig)();
        this.config = (0, auth_jwt_config_1.resolveAuthJwtConfig)();
    }
    shouldIssue() {
        return this.runtime.tokenMode === 'jwt' || this.runtime.tokenMode === 'dual';
    }
    assertReady() {
        this.getPrivateKey();
        this.getPublicKey();
    }
    issueAccessToken(user, sessionId) {
        const privateKey = this.getPrivateKey();
        const now = Math.floor(Date.now() / 1000);
        const header = {
            alg: 'RS256',
            kid: this.config.keyId,
            typ: 'JWT',
        };
        const claims = {
            app_code: user.appCode ?? this.runtime.appCode,
            aud: user.appCode ?? this.runtime.appCode,
            exp: now + ACCESS_TOKEN_TTL_SECONDS,
            iat: now,
            iss: this.config.issuer,
            jti: sessionId,
            portal: user.portal,
            sub: String(user.id),
        };
        const encodedHeader = this.encode(header);
        const encodedClaims = this.encode(claims);
        const signingInput = `${encodedHeader}.${encodedClaims}`;
        const signer = (0, node_crypto_1.createSign)('RSA-SHA256');
        signer.update(signingInput);
        signer.end();
        return `${signingInput}.${signer.sign(privateKey).toString('base64url')}`;
    }
    verifyAccessToken(token, expectedAppCode = this.runtime.appCode) {
        const parts = token.split('.');
        if (parts.length !== 3) {
            throw new common_1.UnauthorizedException('访问令牌格式无效');
        }
        let header;
        let claims;
        try {
            header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
            claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
        }
        catch {
            throw new common_1.UnauthorizedException('访问令牌格式无效');
        }
        if (header.alg !== 'RS256' ||
            header.typ !== 'JWT' ||
            header.kid !== this.config.keyId ||
            claims.iss !== this.config.issuer ||
            claims.aud !== claims.app_code ||
            (expectedAppCode !== null && claims.app_code !== expectedAppCode) ||
            typeof claims.sub !== 'string' ||
            typeof claims.jti !== 'string' ||
            !Number.isFinite(claims.exp) ||
            claims.exp <= Math.floor(Date.now() / 1000)) {
            throw new common_1.UnauthorizedException('访问令牌无效或已过期');
        }
        const verifier = (0, node_crypto_1.createVerify)('RSA-SHA256');
        verifier.update(`${parts[0]}.${parts[1]}`);
        verifier.end();
        if (!verifier.verify(this.getPublicKey(), Buffer.from(parts[2], 'base64url'))) {
            throw new common_1.UnauthorizedException('访问令牌签名无效');
        }
        return claims;
    }
    getJwks() {
        if (!this.config.publicKey) {
            return { keys: [] };
        }
        const jwk = this.getPublicKey().export({ format: 'jwk' });
        return {
            keys: [
                {
                    alg: 'RS256',
                    e: jwk.e,
                    kid: this.config.keyId,
                    kty: jwk.kty,
                    n: jwk.n,
                    use: 'sig',
                },
            ],
        };
    }
    getPrivateKey() {
        if (!this.config.privateKey) {
            throw new Error('AUTH_TOKEN_MODE=jwt or dual requires AUTH_JWT_PRIVATE_KEY');
        }
        this.privateKey ??= (0, node_crypto_1.createPrivateKey)(this.config.privateKey);
        return this.privateKey;
    }
    getPublicKey() {
        if (!this.config.publicKey) {
            throw new Error('JWT verification requires AUTH_JWT_PUBLIC_KEY');
        }
        this.publicKey ??= (0, node_crypto_1.createPublicKey)(this.config.publicKey);
        return this.publicKey;
    }
    encode(value) {
        return Buffer.from(JSON.stringify(value)).toString('base64url');
    }
};
exports.AuthJwtService = AuthJwtService;
exports.AuthJwtService = AuthJwtService = __decorate([
    (0, common_1.Injectable)()
], AuthJwtService);
