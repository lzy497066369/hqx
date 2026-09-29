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
exports.CrmIntegrationAdminController = exports.CrmSyncAdminController = exports.CrmSyncV2ExternalController = exports.CrmSyncExternalController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../common/decorators/require-access.decorator");
const access_token_guard_1 = require("../../common/guards/access-token.guard");
const permission_guard_1 = require("../../common/guards/permission.guard");
const dto_1 = require("./dto");
const crm_integration_service_1 = require("./crm-integration.service");
const crm_sync_service_1 = require("./crm-sync.service");
let CrmSyncExternalController = class CrmSyncExternalController {
    constructor(crmSyncService) {
        this.crmSyncService = crmSyncService;
    }
    receiveContract(token, body) {
        this.crmSyncService.assertExternalToken(token);
        return this.crmSyncService.receiveContract(body);
    }
    receiveExecutionOrder(token, body) {
        this.crmSyncService.assertExternalToken(token);
        return this.crmSyncService.receiveExecutionOrder(body);
    }
};
exports.CrmSyncExternalController = CrmSyncExternalController;
__decorate([
    (0, common_1.Post)('contracts'),
    __param(0, (0, common_1.Headers)('x-crm-token')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CrmContractSyncInput]),
    __metadata("design:returntype", void 0)
], CrmSyncExternalController.prototype, "receiveContract", null);
__decorate([
    (0, common_1.Post)('execution-orders'),
    __param(0, (0, common_1.Headers)('x-crm-token')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CrmExecutionOrderSyncInput]),
    __metadata("design:returntype", void 0)
], CrmSyncExternalController.prototype, "receiveExecutionOrder", null);
exports.CrmSyncExternalController = CrmSyncExternalController = __decorate([
    (0, common_1.Controller)('integration/crm'),
    __metadata("design:paramtypes", [crm_sync_service_1.CrmSyncService])
], CrmSyncExternalController);
let CrmSyncV2ExternalController = class CrmSyncV2ExternalController {
    constructor(crmIntegrationService) {
        this.crmIntegrationService = crmIntegrationService;
    }
    receiveContract(body, request) {
        return this.crmIntegrationService.acceptContract(body, this.signedRequest(request));
    }
    receiveExecutionOrder(body, request) {
        return this.crmIntegrationService.acceptExecutionOrder(body, this.signedRequest(request));
    }
    getRequestStatus(sourceRequestId, type, request) {
        if (type !== 'contract' && type !== 'execution_order') {
            throw new common_1.BadRequestException('type 必须为 contract 或 execution_order');
        }
        return this.crmIntegrationService.getExternalRequestStatus(type, sourceRequestId, this.signedRequest(request, `?type=${encodeURIComponent(type)}`));
    }
    signedRequest(request, query = '') {
        return {
            body: request.rawBody ?? Buffer.alloc(0),
            headers: request.headers,
            ip: request.socket.remoteAddress,
            method: request.method,
            pathAndQuery: `${request.path}${query}`,
        };
    }
};
exports.CrmSyncV2ExternalController = CrmSyncV2ExternalController;
__decorate([
    (0, common_1.Post)('contracts'),
    (0, common_1.HttpCode)(common_1.HttpStatus.ACCEPTED),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], CrmSyncV2ExternalController.prototype, "receiveContract", null);
__decorate([
    (0, common_1.Post)('execution-orders'),
    (0, common_1.HttpCode)(common_1.HttpStatus.ACCEPTED),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], CrmSyncV2ExternalController.prototype, "receiveExecutionOrder", null);
__decorate([
    (0, common_1.Get)('requests/:sourceRequestId'),
    __param(0, (0, common_1.Param)('sourceRequestId')),
    __param(1, (0, common_1.Query)('type')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], CrmSyncV2ExternalController.prototype, "getRequestStatus", null);
exports.CrmSyncV2ExternalController = CrmSyncV2ExternalController = __decorate([
    (0, common_1.Controller)('integration/v2/crm'),
    __metadata("design:paramtypes", [crm_integration_service_1.CrmIntegrationService])
], CrmSyncV2ExternalController);
let CrmSyncAdminController = class CrmSyncAdminController {
    constructor(crmSyncService) {
        this.crmSyncService = crmSyncService;
    }
    listContracts(query) {
        return this.crmSyncService.listContracts(query);
    }
    getContractDetail(id) {
        return this.crmSyncService.getContractDetail(id);
    }
    retryContract(id, user) {
        return this.crmSyncService.retryContract(id, user.username);
    }
    listExecutionOrders(query) {
        return this.crmSyncService.listExecutionOrders(query);
    }
    getExecutionOrderDetail(id) {
        return this.crmSyncService.getExecutionOrderDetail(id);
    }
    retryExecutionOrder(id, user) {
        return this.crmSyncService.retryExecutionOrder(id, user.username);
    }
};
exports.CrmSyncAdminController = CrmSyncAdminController;
__decorate([
    (0, common_1.Get)('contracts'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Sync:List'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CrmSyncAdminController.prototype, "listContracts", null);
__decorate([
    (0, common_1.Get)('contracts/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Sync:List'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CrmSyncAdminController.prototype, "getContractDetail", null);
__decorate([
    (0, common_1.Post)('contracts/:id/retry'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Sync:Retry'),
    (0, operation_log_decorator_1.OperationLog)({ module: 'CRM同步', action: '重试合同同步' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CrmSyncAdminController.prototype, "retryContract", null);
__decorate([
    (0, common_1.Get)('execution-orders'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Sync:List'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CrmSyncAdminController.prototype, "listExecutionOrders", null);
__decorate([
    (0, common_1.Get)('execution-orders/:id'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Sync:List'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CrmSyncAdminController.prototype, "getExecutionOrderDetail", null);
__decorate([
    (0, common_1.Post)('execution-orders/:id/retry'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Sync:Retry'),
    (0, operation_log_decorator_1.OperationLog)({ module: 'CRM同步', action: '重试执行单同步' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CrmSyncAdminController.prototype, "retryExecutionOrder", null);
exports.CrmSyncAdminController = CrmSyncAdminController = __decorate([
    (0, common_1.Controller)('crm-sync'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [crm_sync_service_1.CrmSyncService])
], CrmSyncAdminController);
let CrmIntegrationAdminController = class CrmIntegrationAdminController {
    constructor(crmIntegrationService) {
        this.crmIntegrationService = crmIntegrationService;
    }
    listClients() {
        return this.crmIntegrationService.listClients();
    }
    createClient(body) {
        return this.crmIntegrationService.createClient(body);
    }
    createKey(id, body) {
        return this.crmIntegrationService.createKey(id, body);
    }
    disableKey(id) {
        return this.crmIntegrationService.disableKey(id);
    }
    listRequests(query) {
        return this.crmIntegrationService.listInboundRequests(query);
    }
    retryRequest(id) {
        return this.crmIntegrationService.retryInboundRequest(id);
    }
};
exports.CrmIntegrationAdminController = CrmIntegrationAdminController;
__decorate([
    (0, common_1.Get)('clients'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Integration:Manage'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CrmIntegrationAdminController.prototype, "listClients", null);
__decorate([
    (0, common_1.Post)('clients'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Integration:Manage'),
    (0, operation_log_decorator_1.OperationLog)({ module: 'CRM集成', action: '创建调用方' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dto_1.CreateCrmIntegrationClientInput]),
    __metadata("design:returntype", void 0)
], CrmIntegrationAdminController.prototype, "createClient", null);
__decorate([
    (0, common_1.Post)('clients/:id/keys'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Integration:Manage'),
    (0, operation_log_decorator_1.OperationLog)({ module: 'CRM集成', action: '创建签名密钥' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, dto_1.CreateCrmIntegrationKeyInput]),
    __metadata("design:returntype", void 0)
], CrmIntegrationAdminController.prototype, "createKey", null);
__decorate([
    (0, common_1.Post)('keys/:id/disable'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Integration:Manage'),
    (0, operation_log_decorator_1.OperationLog)({ module: 'CRM集成', action: '停用签名密钥' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CrmIntegrationAdminController.prototype, "disableKey", null);
__decorate([
    (0, common_1.Get)('requests'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Integration:Manage'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CrmIntegrationAdminController.prototype, "listRequests", null);
__decorate([
    (0, common_1.Post)('requests/:id/retry'),
    (0, require_access_decorator_1.RequirePermissions)('Crm:Integration:Manage'),
    (0, operation_log_decorator_1.OperationLog)({ module: 'CRM集成', action: '重新执行入站请求' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CrmIntegrationAdminController.prototype, "retryRequest", null);
exports.CrmIntegrationAdminController = CrmIntegrationAdminController = __decorate([
    (0, common_1.Controller)('crm-integration'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [crm_integration_service_1.CrmIntegrationService])
], CrmIntegrationAdminController);
