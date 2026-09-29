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
exports.PolicyCollectController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const collect_service_1 = require("./collect.service");
let PolicyCollectController = class PolicyCollectController {
    constructor(collectService) {
        this.collectService = collectService;
    }
    async listJobs(query, currentUser) {
        return this.collectService.listJobs(query, currentUser);
    }
    async getJob(id, currentUser) {
        return this.collectService.getJob(id, currentUser);
    }
    async createJob(body, currentUser) {
        return this.collectService.createJob(body, currentUser);
    }
    async updateJob(id, body, currentUser) {
        return this.collectService.updateJob(id, body, currentUser);
    }
    async enableJob(id, currentUser) {
        return this.collectService.setJobEnabled(id, 1, currentUser);
    }
    async disableJob(id, currentUser) {
        return this.collectService.setJobEnabled(id, 0, currentUser);
    }
    async runJob(id, currentUser) {
        return this.collectService.startJobRun(id, currentUser);
    }
    async removeJob(id, currentUser) {
        await this.collectService.removeJob(id, currentUser);
        return null;
    }
    async listRuns(query, currentUser) {
        return this.collectService.listRuns(query, currentUser);
    }
    async getRun(id, currentUser) {
        return this.collectService.getRun(id, currentUser);
    }
    async listRunItems(id, currentUser) {
        return this.collectService.listRunItems(id, currentUser);
    }
    async streamRunProgress(id, currentUser, response) {
        response.setHeader('Cache-Control', 'no-cache, no-transform');
        response.setHeader('Connection', 'keep-alive');
        response.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
        response.flushHeaders?.();
        let closed = false;
        let writing = false;
        const writeSnapshot = async () => {
            if (closed || writing) {
                return;
            }
            writing = true;
            try {
                const run = await this.collectService.getRun(id, currentUser);
                response.write(`event: progress\ndata: ${JSON.stringify(run)}\n\n`);
                const status = run && typeof run === 'object'
                    ? run.status
                    : null;
                if (status === 'success' || status === 'failed') {
                    response.write(`event: done\ndata: ${JSON.stringify(run)}\n\n`);
                    closed = true;
                    response.end();
                }
            }
            catch (error) {
                const message = error instanceof Error ? error.message : String(error);
                response.write(`event: error\ndata: ${JSON.stringify({ message })}\n\n`);
                closed = true;
                response.end();
            }
            finally {
                writing = false;
            }
        };
        await writeSnapshot();
        if (closed) {
            return;
        }
        const timer = setInterval(writeSnapshot, 2000);
        response.on('close', () => {
            closed = true;
            clearInterval(timer);
        });
    }
    async listReviewItems(query, currentUser) {
        return this.collectService.listReviewItems(query, currentUser);
    }
    async getReviewItem(id, currentUser) {
        return this.collectService.getReviewItem(id, currentUser);
    }
    async importReviewItem(id, currentUser) {
        return this.collectService.importReviewItem(id, currentUser);
    }
    async saveReviewItemAsNew(id, currentUser) {
        return this.collectService.importReviewItem(id, currentUser);
    }
    async updateExistingPolicyFile(id, body, currentUser) {
        return this.collectService.updateExistingPolicyFile(id, body, currentUser);
    }
    async linkExistingPolicyFile(id, body, currentUser) {
        return this.collectService.linkExistingPolicyFile(id, body, currentUser);
    }
    async ignoreReviewItem(id, currentUser) {
        return this.collectService.ignoreReviewItem(id, currentUser);
    }
    async listNotifications(query, currentUser) {
        return this.collectService.listNotifications(query, currentUser);
    }
    async getNotification(id, currentUser) {
        return this.collectService.getNotification(id, currentUser);
    }
    async markNotificationRead(id, currentUser) {
        return this.collectService.markNotificationRead(id, currentUser);
    }
    async getWorkbenchSummary(currentUser) {
        return this.collectService.getWorkbenchSummary(currentUser);
    }
};
exports.PolicyCollectController = PolicyCollectController;
__decorate([
    (0, common_1.Get)('collect-jobs'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "listJobs", null);
__decorate([
    (0, common_1.Get)('collect-jobs/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "getJob", null);
__decorate([
    (0, common_1.Post)('collect-jobs'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "createJob", null);
__decorate([
    (0, common_1.Put)('collect-jobs/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "updateJob", null);
__decorate([
    (0, common_1.Post)('collect-jobs/:id/enable'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "enableJob", null);
__decorate([
    (0, common_1.Post)('collect-jobs/:id/disable'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "disableJob", null);
__decorate([
    (0, common_1.Post)('collect-jobs/:id/run'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "runJob", null);
__decorate([
    (0, common_1.Delete)('collect-jobs/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectJob:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "removeJob", null);
__decorate([
    (0, common_1.Get)('collect-runs'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectRun:List'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "listRuns", null);
__decorate([
    (0, common_1.Get)('collect-runs/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectRun:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "getRun", null);
__decorate([
    (0, common_1.Get)('collect-runs/:id/items'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectRun:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "listRunItems", null);
__decorate([
    (0, common_1.Get)('collect-runs/:id/progress-stream'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectRun:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "streamRunProgress", null);
__decorate([
    (0, common_1.Get)('collect-review-items'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectReview:List'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "listReviewItems", null);
__decorate([
    (0, common_1.Get)('collect-review-items/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectReview:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "getReviewItem", null);
__decorate([
    (0, common_1.Post)('collect-review-items/:id/import'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectReview:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "importReviewItem", null);
__decorate([
    (0, common_1.Post)('collect-review-items/:id/save-as-new'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectReview:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "saveReviewItemAsNew", null);
__decorate([
    (0, common_1.Post)('collect-review-items/:id/update-existing'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectReview:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "updateExistingPolicyFile", null);
__decorate([
    (0, common_1.Post)('collect-review-items/:id/link-existing'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectReview:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "linkExistingPolicyFile", null);
__decorate([
    (0, common_1.Post)('collect-review-items/:id/ignore'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectReview:List'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "ignoreReviewItem", null);
__decorate([
    (0, common_1.Get)('collect-notifications'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectWorkbench:View'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "listNotifications", null);
__decorate([
    (0, common_1.Get)('collect-notifications/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectWorkbench:View'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "getNotification", null);
__decorate([
    (0, common_1.Post)('collect-notifications/:id/read'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectWorkbench:View'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "markNotificationRead", null);
__decorate([
    (0, common_1.Get)('collect-workbench/summary'),
    (0, require_access_decorator_1.RequirePermissions)('Policy:CollectWorkbench:View'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PolicyCollectController.prototype, "getWorkbenchSummary", null);
exports.PolicyCollectController = PolicyCollectController = __decorate([
    (0, common_1.Controller)('policy'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [collect_service_1.PolicyCollectService])
], PolicyCollectController);
