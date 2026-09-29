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
exports.PolicyProjectController = void 0;
const common_1 = require("@nestjs/common");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const project_service_1 = require("./project.service");
let PolicyProjectController = class PolicyProjectController {
    constructor(projectService) {
        this.projectService = projectService;
    }
    async list(query) {
        return this.projectService.list(query);
    }
    async detail(id) {
        return this.projectService.detail(id);
    }
    async create(body) {
        return this.projectService.create(body);
    }
    async update(id, body) {
        return this.projectService.update(id, body);
    }
    async enable(id) {
        return this.projectService.setEnabled(id, 1);
    }
    async disable(id) {
        return this.projectService.setEnabled(id, 0);
    }
    async listDeclarationSchemes(id) {
        return this.projectService.listDeclarationSchemes(id);
    }
    async saveDeclarationScheme(id, body) {
        return this.projectService.saveDeclarationScheme(id, body);
    }
    async updateDeclarationScheme(id, body) {
        return this.projectService.updateDeclarationScheme(id, body);
    }
    async publishDeclarationScheme(id) {
        return this.projectService.publishDeclarationScheme(id);
    }
    async remove(id) {
        await this.projectService.remove(id);
        return null;
    }
};
exports.PolicyProjectController = PolicyProjectController;
__decorate([
    (0, common_1.Get)(),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:List'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:List'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:Create'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-统一政策项目', action: '新增统一政策项目' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-统一政策项目', action: '修改统一政策项目' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/enable'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-统一政策项目', action: '启用统一政策项目' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "enable", null);
__decorate([
    (0, common_1.Post)(':id/disable'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-统一政策项目', action: '停用统一政策项目' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "disable", null);
__decorate([
    (0, common_1.Get)(':id/declaration-schemes'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:MaterialRequirement'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "listDeclarationSchemes", null);
__decorate([
    (0, common_1.Post)(':id/declaration-schemes'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:MaterialRequirement'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-申报方案', action: '新增申报方案' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "saveDeclarationScheme", null);
__decorate([
    (0, common_1.Put)('declaration-schemes/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:MaterialRequirement'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-申报方案', action: '修改申报方案' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "updateDeclarationScheme", null);
__decorate([
    (0, common_1.Post)('declaration-schemes/:id/publish'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:MaterialRequirement'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-申报方案', action: '发布申报方案' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "publishDeclarationScheme", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:Project:Delete'),
    (0, operation_log_decorator_1.OperationLog)({ module: '政策管理-统一政策项目', action: '删除统一政策项目' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PolicyProjectController.prototype, "remove", null);
exports.PolicyProjectController = PolicyProjectController = __decorate([
    (0, common_1.Controller)('policy/projects'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [project_service_1.PolicyProjectService])
], PolicyProjectController);
