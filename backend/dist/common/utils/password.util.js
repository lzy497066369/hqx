"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPasswordHash = isPasswordHash;
exports.hashPassword = hashPassword;
exports.verifyPassword = verifyPassword;
const node_crypto_1 = require("node:crypto");
const node_util_1 = require("node:util");
const scrypt = (0, node_util_1.promisify)(node_crypto_1.scrypt);
const HASH_PREFIX = 'scrypt';
const KEY_LENGTH = 64;
function isPasswordHash(value) {
    return value.startsWith(`${HASH_PREFIX}$`);
}
async function hashPassword(password) {
    const salt = (0, node_crypto_1.randomBytes)(16).toString('hex');
    const derivedKey = (await scrypt(password, salt, KEY_LENGTH));
    return `${HASH_PREFIX}$${salt}$${derivedKey.toString('hex')}`;
}
async function verifyPassword(password, storedPassword) {
    if (!isPasswordHash(storedPassword)) {
        const supplied = Buffer.from(password);
        const stored = Buffer.from(storedPassword);
        return supplied.length === stored.length && (0, node_crypto_1.timingSafeEqual)(supplied, stored);
    }
    const [, salt, storedKey] = storedPassword.split('$');
    if (!salt || !storedKey) {
        return false;
    }
    const derivedKey = (await scrypt(password, salt, KEY_LENGTH));
    const storedBuffer = Buffer.from(storedKey, 'hex');
    return (storedBuffer.length === derivedKey.length &&
        (0, node_crypto_1.timingSafeEqual)(storedBuffer, derivedKey));
}
