"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnterpriseImportModule = void 0;
const common_1 = require("@nestjs/common");
const database_module_1 = require("../../../infrastructure/database/database.module");
const auth_module_1 = require("../../auth/auth.module");
const enterprise_account_service_1 = require("../shared/enterprise-account.service");
const import_controller_1 = require("./import.controller");
const import_service_1 = require("./import.service");
const tianyancha_client_service_1 = require("./tianyancha-client.service");
const tianyancha_log_service_1 = require("./tianyancha-log.service");
let EnterpriseImportModule = class EnterpriseImportModule {
};
exports.EnterpriseImportModule = EnterpriseImportModule;
exports.EnterpriseImportModule = EnterpriseImportModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, database_module_1.DatabaseModule],
        controllers: [import_controller_1.EnterpriseImportController],
        exports: [import_service_1.EnterpriseImportService],
        providers: [
            enterprise_account_service_1.EnterpriseAccountService,
            import_service_1.EnterpriseImportService,
            tianyancha_client_service_1.TianyanchaClientService,
            tianyancha_log_service_1.TianyanchaLogService,
        ],
    })
], EnterpriseImportModule);
