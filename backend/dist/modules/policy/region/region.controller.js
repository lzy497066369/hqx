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
exports.PolicyRegionController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const region_service_1 = require("./region.service");
let PolicyRegionController = class PolicyRegionController {
    constructor(regionService) {
        this.regionService = regionService;
    }
    async list(query, currentUser) {
        return this.regionService.list(query, currentUser);
    }
    async tree(query, currentUser) {
        return this.regionService.tree(query, currentUser);
    }
    async create(body) {
        return this.regionService.create(body);
    }
    async update(id, body) {
        return this.regionService.update(id, body);
    }
    async remove(id) {
        await this.regionService.remove(id);
        return null;
    }
};
exports.PolicyRegionController = PolicyRegionController;
__decorate([
    (0, common_1.Get)(),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Region:List'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyRegionController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('tree'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Region:List'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyRegionController.prototype, "tree", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Region:Create'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-区域管理', action: '新增区域' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PolicyRegionController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Region:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-区域管理', action: '修改区域' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyRegionController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Region:Delete'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-区域管理', action: '删除区域' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PolicyRegionController.prototype, "remove", null);
exports.PolicyRegionController = PolicyRegionController = __decorate([
    (0, common_1.Controller)('policy/regions'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [region_service_1.PolicyRegionService])
], PolicyRegionController);
