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
exports.EnterpriseUserController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const user_service_1 = require("./user.service");
let EnterpriseUserController = class EnterpriseUserController {
    constructor(enterpriseUserService) {
        this.enterpriseUserService = enterpriseUserService;
    }
    async list(user, query) {
        return this.enterpriseUserService.list(query, user);
    }
    async detail(user, id) {
        return this.enterpriseUserService.detail(id, user);
    }
    async create(user, body) {
        return this.enterpriseUserService.create(body, user);
    }
    async update(user, id, body) {
        return this.enterpriseUserService.update(id, body, user);
    }
    async resetPassword(user, id) {
        await this.enterpriseUserService.resetPassword(id, user);
        return null;
    }
    async remove(user, id) {
        await this.enterpriseUserService.remove(id, user);
        return null;
    }
};
exports.EnterpriseUserController = EnterpriseUserController;
__decorate([
    (0, common_1.Get)('list'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:User:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseUserController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:User:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], EnterpriseUserController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:User:Create'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业用户', action: '新增企业用户' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseUserController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:User:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业用户', action: '修改企业用户' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseUserController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/reset-password'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:User:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业用户', action: '重置企业用户密码' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], EnterpriseUserController.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:User:Delete'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业用户', action: '删除企业用户' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], EnterpriseUserController.prototype, "remove", null);
exports.EnterpriseUserController = EnterpriseUserController = __decorate([
    (0, common_1.Controller)('enterprise/user'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [user_service_1.EnterpriseUserService])
], EnterpriseUserController);
