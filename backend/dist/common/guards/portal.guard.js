"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortalGuard = void 0;
const common_1 = require("@nestjs/common");
const require_portal_decorator_1 = require("../decorators/require-portal.decorator");
let PortalGuard = class PortalGuard {
    canActivate(context) {
        const handler = context.getHandler();
        const controller = context.getClass();
        const requiredPortals = Reflect.getMetadata(require_portal_decorator_1.REQUIRED_PORTALS_KEY, handler) ??
            Reflect.getMetadata(require_portal_decorator_1.REQUIRED_PORTALS_KEY, controller);
        if (!requiredPortals?.length) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const portal = request.currentUser?.portal;
        if (!portal || !requiredPortals.includes(portal)) {
            throw new common_1.ForbiddenException('Current account cannot access this portal');
        }
        return true;
    }
};
exports.PortalGuard = PortalGuard;
exports.PortalGuard = PortalGuard = __decorate([
    (0, common_1.Injectable)()
], PortalGuard);
