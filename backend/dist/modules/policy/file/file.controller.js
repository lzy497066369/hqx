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
exports.RegionPolicyFileController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const ai_service_1 = require("../../ai/ai.service");
const file_service_1 = require("./file.service");
let RegionPolicyFileController = class RegionPolicyFileController {
    constructor(aiService, fileService) {
        this.aiService = aiService;
        this.fileService = fileService;
    }
    async list(request, query, currentUser) {
        return this.fileService.list(query, request, currentUser);
    }
    async getDefaults(query, currentUser) {
        return this.fileService.getDefaults(query, currentUser);
    }
    async parseDraftByAi(body, currentUser) {
        return this.aiService.parsePolicyFileDraft(body, currentUser);
    }
    async detail(request, id, currentUser) {
        return this.fileService.detail(id, request, currentUser);
    }
    async create(request, body, currentUser) {
        return this.fileService.create(body, request, currentUser);
    }
    async update(request, id, body, currentUser) {
        return this.fileService.update(id, body, request, currentUser);
    }
    async publish(request, id, currentUser) {
        return this.fileService.publish(id, request, currentUser);
    }
    async archive(request, id, currentUser) {
        return this.fileService.archive(id, request, currentUser);
    }
    async expire(request, id, currentUser) {
        return this.fileService.expire(id, request, currentUser);
    }
    async markIncomplete(request, id, currentUser) {
        return this.fileService.markIncomplete(id, request, currentUser);
    }
    async remove(id, currentUser) {
        await this.fileService.remove(id, currentUser);
        return null;
    }
};
exports.RegionPolicyFileController = RegionPolicyFileController;
__decorate([
    (0, common_1.Get)(),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:List'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "list", null);
__decorate([
    (0, common_1.Get)('defaults'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:List'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "getDefaults", null);
__decorate([
    (0, common_1.Post)('ai-parse-draft'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Edit'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "parseDraftByAi", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:List'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "detail", null);
__decorate([
    (0, common_1.Post)(),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Create'),
    (0, operation_log_decorator_1.OperationLog)({
        module: '政策管理-区域政策文件',
        action: '新增政策文件',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Edit'),
    (0, operation_log_decorator_1.OperationLog)({
        module: '政策管理-区域政策文件',
        action: '修改政策文件',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/publish'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Edit'),
    (0, operation_log_decorator_1.OperationLog)({
        module: '政策管理-区域政策文件',
        action: '发布政策文件',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "publish", null);
__decorate([
    (0, common_1.Post)(':id/archive'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Edit'),
    (0, operation_log_decorator_1.OperationLog)({
        module: '政策管理-区域政策文件',
        action: '归档政策文件',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "archive", null);
__decorate([
    (0, common_1.Post)(':id/expire'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Edit'),
    (0, operation_log_decorator_1.OperationLog)({
        module: '政策管理-区域政策文件',
        action: '过期政策文件',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "expire", null);
__decorate([
    (0, common_1.Post)(':id/incomplete'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Edit'),
    (0, operation_log_decorator_1.OperationLog)({
        module: '政策管理-区域政策文件',
        action: '标记未完善政策文件',
    }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "markIncomplete", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:File:Delete'),
    (0, operation_log_decorator_1.OperationLog)({
        module: '政策管理-区域政策文件',
        action: '删除政策文件',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], RegionPolicyFileController.prototype, "remove", null);
exports.RegionPolicyFileController = RegionPolicyFileController = __decorate([
    (0, common_1.Controller)('policy/files'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [ai_service_1.AiService,
        file_service_1.RegionPolicyFileService])
], RegionPolicyFileController);
