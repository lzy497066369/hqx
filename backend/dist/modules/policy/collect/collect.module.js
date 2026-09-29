"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyCollectModule = void 0;
const common_1 = require("@nestjs/common");
const auth_module_1 = require("../../auth/auth.module");
const ai_module_1 = require("../../ai/ai.module");
const database_module_1 = require("../../../infrastructure/database/database.module");
const file_module_1 = require("../file/file.module");
const collect_controller_1 = require("./collect.controller");
const collect_scheduler_1 = require("./collect.scheduler");
const collect_service_1 = require("./collect.service");
const policy_search_provider_1 = require("./policy-search.provider");
const region_access_service_1 = require("../shared/region-access.service");
let PolicyCollectModule = class PolicyCollectModule {
};
exports.PolicyCollectModule = PolicyCollectModule;
exports.PolicyCollectModule = PolicyCollectModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, ai_module_1.AiModule, database_module_1.DatabaseModule, file_module_1.RegionPolicyFileModule],
        controllers: [collect_controller_1.PolicyCollectController],
        providers: [
            collect_scheduler_1.PolicyCollectScheduler,
            collect_service_1.PolicyCollectService,
            policy_search_provider_1.PolicySearchProvider,
            region_access_service_1.RegionAccessService,
        ],
        exports: [collect_service_1.PolicyCollectService],
    })
], PolicyCollectModule);
