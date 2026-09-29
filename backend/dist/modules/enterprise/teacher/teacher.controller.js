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
exports.EnterpriseTeacherController = void 0;
const common_1 = require("@nestjs/common");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const teacher_service_1 = require("./teacher.service");
let EnterpriseTeacherController = class EnterpriseTeacherController {
    constructor(teacherService) {
        this.teacherService = teacherService;
    }
    async candidates() {
        return this.teacherService.candidates();
    }
    async list(query) {
        return this.teacherService.list(query);
    }
    async detail(id) {
        return this.teacherService.detail(id);
    }
    async create(body) {
        return this.teacherService.create(body);
    }
    async update(id, body) {
        return this.teacherService.update(id, body);
    }
    async remove(id) {
        await this.teacherService.remove(id);
        return null;
    }
};
exports.EnterpriseTeacherController = EnterpriseTeacherController;
__decorate([
    (0, common_1.Get)('candidates'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EnterpriseTeacherController.prototype, "candidates", null);
__decorate([
    (0, common_1.Get)('list'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EnterpriseTeacherController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnterpriseTeacherController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-项目老师', action: '绑定项目老师' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EnterpriseTeacherController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-项目老师', action: '修改项目老师绑定' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseTeacherController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-项目老师', action: '删除项目老师绑定' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EnterpriseTeacherController.prototype, "remove", null);
exports.EnterpriseTeacherController = EnterpriseTeacherController = __decorate([
    (0, common_1.Controller)('enterprise/teacher'),
    (0, require_access_decorator_1.RequireRoles)('admin', 'super_admin'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [teacher_service_1.EnterpriseTeacherService])
], EnterpriseTeacherController);
