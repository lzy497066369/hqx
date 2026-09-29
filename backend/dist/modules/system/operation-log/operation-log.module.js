"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemOperationLogModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const operation_log_interceptor_1 = require("../../../common/interceptors/operation-log.interceptor");
const auth_module_1 = require("../../auth/auth.module");
const database_module_1 = require("../../../infrastructure/database/database.module");
const operation_log_repository_1 = require("../../../infrastructure/database/repositories/operation-log.repository");
const operation_log_controller_1 = require("./operation-log.controller");
const operation_log_service_1 = require("./operation-log.service");
let SystemOperationLogModule = class SystemOperationLogModule {
};
exports.SystemOperationLogModule = SystemOperationLogModule;
exports.SystemOperationLogModule = SystemOperationLogModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, database_module_1.DatabaseModule],
        controllers: [operation_log_controller_1.SystemOperationLogController],
        providers: [
            operation_log_service_1.SystemOperationLogService,
            operation_log_repository_1.OperationLogRepository,
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: operation_log_interceptor_1.OperationLogInterceptor,
            },
        ],
    })
], SystemOperationLogModule);
