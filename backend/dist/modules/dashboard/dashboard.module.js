"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const client_declaration_entity_1 = require("../../infrastructure/database/entities/client-declaration.entity");
const client_user_profile_entity_1 = require("../../infrastructure/database/entities/client-user-profile.entity");
const enterprise_employee_record_entity_1 = require("../../infrastructure/database/entities/enterprise-employee-record.entity");
const enterprise_entity_1 = require("../../infrastructure/database/entities/enterprise.entity");
const enterprise_finance_record_entity_1 = require("../../infrastructure/database/entities/enterprise-finance-record.entity");
const enterprise_material_entity_1 = require("../../infrastructure/database/entities/enterprise-material.entity");
const enterprise_owner_entity_1 = require("../../infrastructure/database/entities/enterprise-owner.entity");
const enterprise_profile_stat_entity_1 = require("../../infrastructure/database/entities/enterprise-profile-stat.entity");
const enterprise_profile_stat_item_entity_1 = require("../../infrastructure/database/entities/enterprise-profile-stat-item.entity");
const enterprise_property_record_entity_1 = require("../../infrastructure/database/entities/enterprise-property-record.entity");
const enterprise_teacher_entity_1 = require("../../infrastructure/database/entities/enterprise-teacher.entity");
const enterprise_user_entity_1 = require("../../infrastructure/database/entities/enterprise-user.entity");
const operation_log_entity_1 = require("../../infrastructure/database/entities/operation-log.entity");
const policy_project_entity_1 = require("../../infrastructure/database/entities/policy-project.entity");
const region_policy_file_entity_1 = require("../../infrastructure/database/entities/region-policy-file.entity");
const user_entity_1 = require("../../infrastructure/database/entities/user.entity");
const auth_module_1 = require("../auth/auth.module");
const collect_module_1 = require("../policy/collect/collect.module");
const dashboard_controller_1 = require("./dashboard.controller");
const dashboard_service_1 = require("./dashboard.service");
let DashboardModule = class DashboardModule {
};
exports.DashboardModule = DashboardModule;
exports.DashboardModule = DashboardModule = __decorate([
    (0, common_1.Module)({
        imports: [
            auth_module_1.AuthModule,
            collect_module_1.PolicyCollectModule,
            typeorm_1.TypeOrmModule.forFeature([
                client_declaration_entity_1.ClientDeclarationEntity,
                client_user_profile_entity_1.ClientUserProfileEntity,
                enterprise_employee_record_entity_1.EnterpriseEmployeeRecordEntity,
                enterprise_entity_1.EnterpriseEntity,
                enterprise_finance_record_entity_1.EnterpriseFinanceRecordEntity,
                enterprise_material_entity_1.EnterpriseMaterialEntity,
                enterprise_owner_entity_1.EnterpriseOwnerEntity,
                enterprise_profile_stat_entity_1.EnterpriseProfileStatEntity,
                enterprise_profile_stat_item_entity_1.EnterpriseProfileStatItemEntity,
                enterprise_property_record_entity_1.EnterprisePropertyRecordEntity,
                enterprise_teacher_entity_1.EnterpriseTeacherEntity,
                enterprise_user_entity_1.EnterpriseUserEntity,
                operation_log_entity_1.OperationLogEntity,
                policy_project_entity_1.PolicyProjectEntity,
                region_policy_file_entity_1.RegionPolicyFileEntity,
                user_entity_1.UserEntity,
            ]),
        ],
        controllers: [dashboard_controller_1.DashboardController],
        providers: [dashboard_service_1.DashboardService],
    })
], DashboardModule);
