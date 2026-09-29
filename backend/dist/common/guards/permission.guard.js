"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PermissionGuard = void 0;
const common_1 = require("@nestjs/common");
const require_access_decorator_1 = require("../decorators/require-access.decorator");
const ADMIN_ROLES = new Set(['admin', 'super_admin']);
let PermissionGuard = class PermissionGuard {
    canActivate(context) {
        const handler = context.getHandler();
        const controller = context.getClass();
        const requiredPermissions = Reflect.getMetadata(require_access_decorator_1.REQUIRED_PERMISSIONS_KEY, handler) ?? Reflect.getMetadata(require_access_decorator_1.REQUIRED_PERMISSIONS_KEY, controller);
        const requiredRoles = Reflect.getMetadata(require_access_decorator_1.REQUIRED_ROLES_KEY, handler) ?? Reflect.getMetadata(require_access_decorator_1.REQUIRED_ROLES_KEY, controller);
        if (!requiredPermissions?.length && !requiredRoles?.length) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const user = request.currentUser;
        if (!user) {
            throw new common_1.ForbiddenException('当前账号无访问权限');
        }
        if (user.roles.some((role) => ADMIN_ROLES.has(role))) {
            return true;
        }
        if (requiredRoles?.length &&
            !requiredRoles.some((role) => user.roles.includes(role))) {
            throw new common_1.ForbiddenException('当前账号无角色访问权限');
        }
        if (requiredPermissions?.length &&
            !requiredPermissions.every((permission) => user.permissions?.includes(permission))) {
            throw new common_1.ForbiddenException('当前账号缺少操作权限');
        }
        return true;
    }
};
exports.PermissionGuard = PermissionGuard;
exports.PermissionGuard = PermissionGuard = __decorate([
    (0, common_1.Injectable)()
], PermissionGuard);
