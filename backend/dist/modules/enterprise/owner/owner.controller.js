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
exports.EnterpriseOwnerController = void 0;
const common_1 = require("@nestjs/common");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const owner_service_1 = require("./owner.service");
let EnterpriseOwnerController = class EnterpriseOwnerController {
    constructor(ownerService) {
        this.ownerService = ownerService;
    }
    async list(query) {
        return this.ownerService.list(query);
    }
    async detail(id) {
        return this.ownerService.detail(id);
    }
    async create(body) {
        return this.ownerService.create(body);
    }
    async update(id, body) {
        return this.ownerService.update(id, body);
    }
    async resetPassword(id) {
        await this.ownerService.resetPassword(id);
        return null;
    }
    async remove(id) {
        await this.ownerService.remove(id);
        return null;
    }
};
exports.EnterpriseOwnerController = EnterpriseOwnerController;
__decorate([
    (0, common_1.Get)('list'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Owner:List'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EnterpriseOwnerController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Owner:List'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnterpriseOwnerController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Owner:Create'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业负责人', action: '新增企业负责人' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EnterpriseOwnerController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Owner:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业负责人', action: '修改企业负责人' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseOwnerController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/reset-password'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Owner:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业负责人', action: '重置企业负责人密码' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnterpriseOwnerController.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Owner:Delete'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业负责人', action: '删除企业负责人' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnterpriseOwnerController.prototype, "remove", null);
exports.EnterpriseOwnerController = EnterpriseOwnerController = __decorate([
    (0, common_1.Controller)('enterprise/owner'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [owner_service_1.EnterpriseOwnerService])
], EnterpriseOwnerController);
