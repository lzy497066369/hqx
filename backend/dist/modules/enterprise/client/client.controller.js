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
exports.EnterpriseClientController = void 0;
const common_1 = require("@nestjs/common");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const require_portal_decorator_1 = require("../../../common/decorators/require-portal.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const portal_guard_1 = require("../../../common/guards/portal.guard");
const client_service_1 = require("./client.service");
let EnterpriseClientController = class EnterpriseClientController {
    constructor(clientService) {
        this.clientService = clientService;
    }
    async currentEnterprise(user) {
        return this.clientService.getCurrentEnterprise(user.id);
    }
};
exports.EnterpriseClientController = EnterpriseClientController;
__decorate([
    (0, common_1.Get)('current'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EnterpriseClientController.prototype, "currentEnterprise", null);
exports.EnterpriseClientController = EnterpriseClientController = __decorate([
    (0, common_1.Controller)('enterprise/client'),
    (0, require_portal_decorator_1.RequirePortals)('client'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, portal_guard_1.PortalGuard),
    __metadata("design:paramtypes", [client_service_1.EnterpriseClientService])
], EnterpriseClientController);
