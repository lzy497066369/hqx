"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("../auth/auth.module");
const ai_audit_log_entity_1 = require("../../infrastructure/database/entities/ai-audit-log.entity");
const ai_result_entity_1 = require("../../infrastructure/database/entities/ai-result.entity");
const ai_task_entity_1 = require("../../infrastructure/database/entities/ai-task.entity");
const region_policy_file_entity_1 = require("../../infrastructure/database/entities/region-policy-file.entity");
const ai_audit_log_service_1 = require("./ai-audit-log.service");
const ai_context_service_1 = require("./ai-context.service");
const ai_controller_1 = require("./ai.controller");
const ai_gateway_service_1 = require("./ai-gateway.service");
const ai_result_service_1 = require("./ai-result.service");
const ai_service_1 = require("./ai.service");
const ai_task_service_1 = require("./ai-task.service");
const openai_compatible_provider_1 = require("./providers/openai-compatible.provider");
const policy_parse_scene_1 = require("./scenes/policy-parse.scene");
let AiModule = class AiModule {
};
exports.AiModule = AiModule;
exports.AiModule = AiModule = __decorate([
    (0, common_1.Module)({
        imports: [
            auth_module_1.AuthModule,
            typeorm_1.TypeOrmModule.forFeature([
                ai_audit_log_entity_1.AiAuditLogEntity,
                ai_result_entity_1.AiResultEntity,
                ai_task_entity_1.AiTaskEntity,
                region_policy_file_entity_1.RegionPolicyFileEntity,
            ]),
        ],
        controllers: [ai_controller_1.AiController],
        providers: [
            ai_audit_log_service_1.AiAuditLogService,
            ai_context_service_1.AiContextService,
            ai_gateway_service_1.AiGatewayService,
            ai_result_service_1.AiResultService,
            ai_service_1.AiService,
            ai_task_service_1.AiTaskService,
            openai_compatible_provider_1.OpenAiCompatibleProvider,
            policy_parse_scene_1.PolicyParseScene,
        ],
        exports: [ai_service_1.AiService],
    })
], AiModule);
