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
exports.SystemUserController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const portal_type_1 = require("../../../common/types/portal-type");
const system_utils_1 = require("../shared/system.utils");
const user_service_1 = require("./user.service");
let SystemUserController = class SystemUserController {
    constructor(userService) {
        this.userService = userService;
    }
    async list(user, query) {
        return this.userService.list(query, (0, system_utils_1.resolveManagedPortalType)(query.portalType, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE), user);
    }
    async create(user, body) {
        return this.userService.create(body, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE);
    }
    async update(user, id, body) {
        return this.userService.update(id, body, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE);
    }
    async remove(user, id, portalType) {
        await this.userService.remove(id, (0, system_utils_1.resolveManagedPortalType)(portalType, user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE));
        return null;
    }
};
exports.SystemUserController = SystemUserController;
__decorate([
    (0, common_1.Get)('list'),
    (0, require_access_decorator_1.RequirePermissions)('System:User:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SystemUserController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_access_decorator_1.RequirePermissions)('System:User:Create'),
    (0, operation_log_decorator_1.OperationLog)({ module: '系统管理-用户', action: '新增用户' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SystemUserController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('System:User:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '系统管理-用户', action: '修改用户' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], SystemUserController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('System:User:Delete'),
    (0, operation_log_decorator_1.OperationLog)({ module: '系统管理-用户', action: '删除用户' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('portalType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], SystemUserController.prototype, "remove", null);
exports.SystemUserController = SystemUserController = __decorate([
    (0, common_1.Controller)('system/user'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [user_service_1.SystemUserService])
], SystemUserController);
