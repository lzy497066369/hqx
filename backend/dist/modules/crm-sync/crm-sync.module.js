"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrmSyncModule = void 0;
const common_1 = require("@nestjs/common");
const database_module_1 = require("../../infrastructure/database/database.module");
const auth_module_1 = require("../auth/auth.module");
const import_module_1 = require("../enterprise/import/import.module");
const crm_integration_service_1 = require("./crm-integration.service");
const crm_sync_controller_1 = require("./crm-sync.controller");
const crm_sync_scheduler_1 = require("./crm-sync.scheduler");
const crm_sync_service_1 = require("./crm-sync.service");
let CrmSyncModule = class CrmSyncModule {
};
exports.CrmSyncModule = CrmSyncModule;
exports.CrmSyncModule = CrmSyncModule = __decorate([
    (0, common_1.Module)({
        controllers: [
            crm_sync_controller_1.CrmSyncExternalController,
            crm_sync_controller_1.CrmSyncV2ExternalController,
            crm_sync_controller_1.CrmSyncAdminController,
            crm_sync_controller_1.CrmIntegrationAdminController,
        ],
        imports: [auth_module_1.AuthModule, database_module_1.DatabaseModule, import_module_1.EnterpriseImportModule],
        providers: [crm_sync_service_1.CrmSyncService, crm_integration_service_1.CrmIntegrationService, crm_sync_scheduler_1.CrmSyncScheduler],
    })
], CrmSyncModule);
