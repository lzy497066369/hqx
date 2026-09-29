"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemRoleController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const portal_type_1 = require("../../../common/types/portal-type");
const auth_runtime_config_1 = require("../../auth/auth-runtime.config");
const system_utils_1 = require("../shared/system.utils");
const role_service_1 = require("./role.service");
let SystemRoleController = class SystemRoleController {
    constructor(roleService) {
        this.roleService = roleService;
    }
    async list(user, query) {
        return this.roleService.list(query, (0, system_utils_1.resolveManagedPortalType)(query.portalType, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE), user.appCode ?? auth_runtime_config_1.DEFAULT_AUTH_APP_CODE);
    }
    async create(user, body) {
        return this.roleService.create(body, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE, user.appCode ?? auth_runtime_config_1.DEFAULT_AUTH_APP_CODE);
    }
    async update(user, id, body) {
        return this.roleService.update(id, body, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE, user.appCode ?? auth_runtime_config_1.DEFAULT_AUTH_APP_CODE);
    }
    async remove(user, id, portalType) {
        await this.roleService.remove(id, (0, system_utils_1.resolveManagedPortalType)(portalType, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE), user.appCode ?? auth_runtime_config_1.DEFAULT_AUTH_APP_CODE);
        return null;
    }
};
exports.SystemRoleController = SystemRoleController;
__decorate([
    (0, common_1.Get)('list'),
    (0, require_access_decorator_1.RequireRoles)('admin', 'super_admin'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SystemRoleController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_access_decorator_1.RequireRoles)('admin', 'super_admin'),
    (0, operation_log_decorator_1.OperationLog)({ module: '系统管理-角色', action: '新增角色' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SystemRoleController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, require_access_decorator_1.RequireRoles)('admin', 'super_admin'),
    (0, operation_log_decorator_1.OperationLog)({ module: '系统管理-角色', action: '修改角色' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], SystemRoleController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_access_decorator_1.RequireRoles)('admin', 'super_admin'),
    (0, operation_log_decorator_1.OperationLog)({ module: '系统管理-角色', action: '删除角色' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('portalType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], SystemRoleController.prototype, "remove", null);
exports.SystemRoleController = SystemRoleController = __decorate([
    (0, common_1.Controller)('system/role'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [role_service_1.SystemRoleService])
], SystemRoleController);
