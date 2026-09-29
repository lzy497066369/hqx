"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createToken = createToken;
exports.formatExpiryDate = formatExpiryDate;
const crypto_1 = require("crypto");
function createToken(prefix) {
    return `${prefix}_${(0, crypto_1.randomUUID)().replace(/-/g, '')}`;
}
function formatExpiryDate(ttlMinutes) {
    const date = new Date();
    date.setMinutes(date.getMinutes() + ttlMinutes);
    return date.toISOString();
}
