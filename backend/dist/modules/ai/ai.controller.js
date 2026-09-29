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
exports.AiController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const require_access_decorator_1 = require("../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../common/guards/access-token.guard");
const permission_guard_1 = require("../../common/guards/permission.guard");
const ai_service_1 = require("./ai.service");
const dto_1 = require("./dto");
let AiController = class AiController {
    constructor(aiService) {
        this.aiService = aiService;
    }
    async createTask(body, currentUser) {
        return this.aiService.createTask(body, currentUser);
    }
    async chatTest(body, currentUser) {
        return this.aiService.chatTest(body, currentUser);
    }
    async chatTestStream(body, currentUser, response) {
        response.setHeader('Cache-Control', 'no-cache, no-transform');
        response.setHeader('Connection', 'keep-alive');
        response.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        response.flushHeaders?.();
        try {
            const result = await this.aiService.chatTestStream(body, currentUser, (content) => {
                response.write(`event: delta\ndata: ${JSON.stringify({ content })}\n\n`);
            });
            response.write(`event: done\ndata: ${JSON.stringify(result)}\n\n`);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            response.write(`event: error\ndata: ${JSON.stringify({ message })}\n\n`);
        }
        finally {
            response.end();
        }
    }
    async searchHealthCheck(currentUser) {
        return this.aiService.searchHealthCheck(currentUser, { force: true });
    }
    async listTasks(query, currentUser) {
        return this.aiService.listTasks(query, currentUser);
    }
    async getTask(id) {
        return this.aiService.getTask(id);
    }
    async listAuditLogs(query, currentUser) {
        return this.aiService.listAuditLogs(query, currentUser);
    }
    async getStatsSummary(currentUser) {
        return this.aiService.getStatsSummary(currentUser);
    }
    async confirmResult(id, _body, currentUser) {
        return this.aiService.confirmResult(id, currentUser);
    }
    async rejectResult(id, _body, currentUser) {
        return this.aiService.rejectResult(id, currentUser);
    }
};
exports.AiController = AiController;
__decorate([
    (0, common_1.Post)('tasks'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateAiTaskDto, Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "createTask", null);
__decorate([
    (0, common_1.Post)('chat-test'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateAiChatTestDto, Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "chatTest", null);
__decorate([
    (0, common_1.Post)('chat-test/stream'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateAiChatTestDto, Object, Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "chatTestStream", null);
__decorate([
    (0, common_1.Post)('search-health-check'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "searchHealthCheck", null);
__decorate([
    (0, common_1.Get)('tasks'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "listTasks", null);
__decorate([
    (0, common_1.Get)('tasks/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "getTask", null);
__decorate([
    (0, common_1.Get)('audit-logs'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "listAuditLogs", null);
__decorate([
    (0, common_1.Get)('stats/summary'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "getStatsSummary", null);
__decorate([
    (0, common_1.Post)('results/:id/confirm'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, dto_1.UpdateAiResultStatusDto, Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "confirmResult", null);
__decorate([
    (0, common_1.Post)('results/:id/reject'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, dto_1.UpdateAiResultStatusDto, Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "rejectResult", null);
exports.AiController = AiController = __decorate([
    (0, common_1.Controller)('ai'),
    (0, require_access_decorator_1.RequireRoles)('admin', 'super_admin'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [ai_service_1.AiService])
], AiController);
