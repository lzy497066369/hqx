"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readCookie = readCookie;
function readCookie(cookieHeader, name) {
    if (!cookieHeader) {
        return null;
    }
    const parts = cookieHeader.split(';').map((item) => item.trim());
    for (const part of parts) {
        const [key, ...rest] = part.split('=');
        if (key === name) {
            return decodeURIComponent(rest.join('='));
        }
    }
    return null;
}
