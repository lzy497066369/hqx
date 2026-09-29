"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginThrottleService = void 0;
const common_1 = require("@nestjs/common");
const LOCK_DURATION_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;
const WINDOW_DURATION_MS = 15 * 60 * 1000;
let LoginThrottleService = class LoginThrottleService {
    constructor() {
        this.attempts = new Map();
    }
    assertAllowed(keys) {
        const now = Date.now();
        for (const key of keys) {
            const state = this.getActiveState(key, now);
            if (state?.lockedUntil && state.lockedUntil > now) {
                throw new common_1.HttpException('Too many failed login attempts. Please try again later.', common_1.HttpStatus.TOO_MANY_REQUESTS);
            }
        }
    }
    recordFailure(keys) {
        const now = Date.now();
        for (const key of keys) {
            const state = this.getActiveState(key, now) ?? {
                failures: 0,
                lockedUntil: null,
                windowStartedAt: now,
            };
            state.failures += 1;
            if (state.failures >= MAX_FAILURES) {
                state.lockedUntil = now + LOCK_DURATION_MS;
            }
            this.attempts.set(key, state);
        }
    }
    clear(keys) {
        keys.forEach((key) => this.attempts.delete(key));
    }
    getActiveState(key, now) {
        const state = this.attempts.get(key);
        if (!state) {
            return null;
        }
        if (state.lockedUntil && state.lockedUntil <= now) {
            this.attempts.delete(key);
            return null;
        }
        if (now - state.windowStartedAt > WINDOW_DURATION_MS) {
            this.attempts.delete(key);
            return null;
        }
        return state;
    }
};
exports.LoginThrottleService = LoginThrottleService;
exports.LoginThrottleService = LoginThrottleService = __decorate([
    (0, common_1.Injectable)()
], LoginThrottleService);
