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
exports.EnterpriseImportController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const import_service_1 = require("./import.service");
let EnterpriseImportController = class EnterpriseImportController {
    constructor(enterpriseImportService) {
        this.enterpriseImportService = enterpriseImportService;
    }
    async search(keyword, user) {
        return this.enterpriseImportService.search(keyword, user);
    }
    async preview(externalId, user) {
        return this.enterpriseImportService.preview(externalId, user);
    }
    async confirm(body, user) {
        return this.enterpriseImportService.confirm(body, user);
    }
};
exports.EnterpriseImportController = EnterpriseImportController;
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('keyword')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseImportController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('preview'),
    __param(0, (0, common_1.Query)('externalId')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseImportController.prototype, "preview", null);
__decorate([
    (0, common_1.Post)('confirm'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业管理-企业资料', action: '天眼查导入企业' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseImportController.prototype, "confirm", null);
exports.EnterpriseImportController = EnterpriseImportController = __decorate([
    (0, common_1.Controller)('enterprise/import'),
    (0, require_access_decorator_1.RequireRoles)('admin', 'super_admin', 'project_teacher'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [import_service_1.EnterpriseImportService])
], EnterpriseImportController);
