"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const ai_draft_entity_1 = require("./entities/ai-draft.entity");
const ai_result_entity_1 = require("./entities/ai-result.entity");
const ai_task_entity_1 = require("./entities/ai-task.entity");
const app_client_entity_1 = require("./entities/app-client.entity");
const app_entity_1 = require("./entities/app.entity");
const client_user_profile_entity_1 = require("./entities/client-user-profile.entity");
const client_declaration_entity_1 = require("./entities/client-declaration.entity");
const crm_contract_sync_record_entity_1 = require("./entities/crm-contract-sync-record.entity");
const crm_execution_order_sync_record_entity_1 = require("./entities/crm-execution-order-sync-record.entity");
const crm_integration_client_entity_1 = require("./entities/crm-integration-client.entity");
const crm_integration_inbound_request_entity_1 = require("./entities/crm-integration-inbound-request.entity");
const crm_integration_key_entity_1 = require("./entities/crm-integration-key.entity");
const crm_integration_nonce_entity_1 = require("./entities/crm-integration-nonce.entity");
const crm_integration_outbox_task_entity_1 = require("./entities/crm-integration-outbox-task.entity");
const crm_sync_attempt_log_entity_1 = require("./entities/crm-sync-attempt-log.entity");
const declaration_scheme_entity_1 = require("./entities/declaration-scheme.entity");
const declaration_preset_entity_1 = require("./entities/declaration-preset.entity");
const declaration_material_check_entity_1 = require("./entities/declaration-material-check.entity");
const declaration_material_check_item_entity_1 = require("./entities/declaration-material-check-item.entity");
const enterprise_account_record_entity_1 = require("./entities/enterprise-account-record.entity");
const enterprise_certificate_record_entity_1 = require("./entities/enterprise-certificate-record.entity");
const enterprise_contract_record_entity_1 = require("./entities/enterprise-contract-record.entity");
const enterprise_document_record_entity_1 = require("./entities/enterprise-document-record.entity");
const enterprise_employee_record_entity_1 = require("./entities/enterprise-employee-record.entity");
const enterprise_entity_1 = require("./entities/enterprise.entity");
const enterprise_basic_info_entity_1 = require("./entities/enterprise-basic-info.entity");
const enterprise_contact_entity_1 = require("./entities/enterprise-contact.entity");
const enterprise_finance_record_entity_1 = require("./entities/enterprise-finance-record.entity");
const enterprise_material_entity_1 = require("./entities/enterprise-material.entity");
const enterprise_material_parse_error_entity_1 = require("./entities/enterprise-material-parse-error.entity");
const enterprise_owner_entity_1 = require("./entities/enterprise-owner.entity");
const enterprise_photo_record_entity_1 = require("./entities/enterprise-photo-record.entity");
const enterprise_profile_stat_entity_1 = require("./entities/enterprise-profile-stat.entity");
const enterprise_profile_stat_item_entity_1 = require("./entities/enterprise-profile-stat-item.entity");
const enterprise_person_entity_1 = require("./entities/enterprise-person.entity");
const enterprise_property_record_entity_1 = require("./entities/enterprise-property-record.entity");
const enterprise_teacher_entity_1 = require("./entities/enterprise-teacher.entity");
const enterprise_user_entity_1 = require("./entities/enterprise-user.entity");
const gaoxin_book_draft_entity_1 = require("./entities/gaoxin-book-draft.entity");
const menu_entity_1 = require("./entities/menu.entity");
const operation_log_entity_1 = require("./entities/operation-log.entity");
const policy_project_entity_1 = require("./entities/policy-project.entity");
const policy_collect_job_entity_1 = require("./entities/policy-collect-job.entity");
const policy_collect_notification_entity_1 = require("./entities/policy-collect-notification.entity");
const policy_collect_run_entity_1 = require("./entities/policy-collect-run.entity");
const policy_collect_run_item_entity_1 = require("./entities/policy-collect-run-item.entity");
const dept_entity_1 = require("./entities/dept.entity");
const permission_entity_1 = require("./entities/permission.entity");
const region_policy_file_entity_1 = require("./entities/region-policy-file.entity");
const region_entity_1 = require("./entities/region.entity");
const role_permission_entity_1 = require("./entities/role-permission.entity");
const role_entity_1 = require("./entities/role.entity");
const project_material_requirement_entity_1 = require("./entities/project-material-requirement.entity");
const project_material_requirement_item_entity_1 = require("./entities/project-material-requirement-item.entity");
const tianyancha_api_call_log_entity_1 = require("./entities/tianyancha-api-call-log.entity");
const user_role_entity_1 = require("./entities/user-role.entity");
const user_entity_1 = require("./entities/user.entity");
const user_app_entity_1 = require("./entities/user-app.entity");
const menu_repository_1 = require("./repositories/menu.repository");
const operation_log_repository_1 = require("./repositories/operation-log.repository");
const dept_repository_1 = require("./repositories/dept.repository");
const permission_repository_1 = require("./repositories/permission.repository");
const role_repository_1 = require("./repositories/role.repository");
const user_repository_1 = require("./repositories/user.repository");
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                user_entity_1.UserEntity,
                user_app_entity_1.UserAppEntity,
                role_entity_1.RoleEntity,
                user_role_entity_1.UserRoleEntity,
                permission_entity_1.PermissionEntity,
                role_permission_entity_1.RolePermissionEntity,
                dept_entity_1.DeptEntity,
                menu_entity_1.MenuEntity,
                operation_log_entity_1.OperationLogEntity,
                ai_draft_entity_1.AiDraftEntity,
                ai_result_entity_1.AiResultEntity,
                ai_task_entity_1.AiTaskEntity,
                client_declaration_entity_1.ClientDeclarationEntity,
                crm_contract_sync_record_entity_1.CrmContractSyncRecordEntity,
                crm_execution_order_sync_record_entity_1.CrmExecutionOrderSyncRecordEntity,
                crm_integration_client_entity_1.CrmIntegrationClientEntity,
                crm_integration_inbound_request_entity_1.CrmIntegrationInboundRequestEntity,
                crm_integration_key_entity_1.CrmIntegrationKeyEntity,
                crm_integration_nonce_entity_1.CrmIntegrationNonceEntity,
                crm_integration_outbox_task_entity_1.CrmIntegrationOutboxTaskEntity,
                crm_sync_attempt_log_entity_1.CrmSyncAttemptLogEntity,
                declaration_scheme_entity_1.DeclarationSchemeEntity,
                declaration_preset_entity_1.DeclarationPresetEntity,
                client_user_profile_entity_1.ClientUserProfileEntity,
                declaration_material_check_entity_1.DeclarationMaterialCheckEntity,
                declaration_material_check_item_entity_1.DeclarationMaterialCheckItemEntity,
                enterprise_account_record_entity_1.EnterpriseAccountRecordEntity,
                enterprise_entity_1.EnterpriseEntity,
                enterprise_basic_info_entity_1.EnterpriseBasicInfoEntity,
                enterprise_certificate_record_entity_1.EnterpriseCertificateRecordEntity,
                enterprise_contact_entity_1.EnterpriseContactEntity,
                enterprise_contract_record_entity_1.EnterpriseContractRecordEntity,
                enterprise_document_record_entity_1.EnterpriseDocumentRecordEntity,
                enterprise_employee_record_entity_1.EnterpriseEmployeeRecordEntity,
                enterprise_finance_record_entity_1.EnterpriseFinanceRecordEntity,
                enterprise_material_entity_1.EnterpriseMaterialEntity,
                enterprise_material_parse_error_entity_1.EnterpriseMaterialParseErrorEntity,
                enterprise_owner_entity_1.EnterpriseOwnerEntity,
                enterprise_photo_record_entity_1.EnterprisePhotoRecordEntity,
                enterprise_profile_stat_entity_1.EnterpriseProfileStatEntity,
                enterprise_profile_stat_item_entity_1.EnterpriseProfileStatItemEntity,
                enterprise_person_entity_1.EnterprisePersonEntity,
                enterprise_property_record_entity_1.EnterprisePropertyRecordEntity,
                enterprise_teacher_entity_1.EnterpriseTeacherEntity,
                enterprise_user_entity_1.EnterpriseUserEntity,
                gaoxin_book_draft_entity_1.GaoxinBookDraftEntity,
                region_entity_1.RegionEntity,
                policy_collect_job_entity_1.PolicyCollectJobEntity,
                policy_collect_notification_entity_1.PolicyCollectNotificationEntity,
                policy_collect_run_entity_1.PolicyCollectRunEntity,
                policy_collect_run_item_entity_1.PolicyCollectRunItemEntity,
                policy_project_entity_1.PolicyProjectEntity,
                project_material_requirement_entity_1.ProjectMaterialRequirementEntity,
                project_material_requirement_item_entity_1.ProjectMaterialRequirementItemEntity,
                region_policy_file_entity_1.RegionPolicyFileEntity,
                tianyancha_api_call_log_entity_1.TianyanchaApiCallLogEntity,
                app_entity_1.AppEntity,
                app_client_entity_1.AppClientEntity,
            ]),
        ],
        providers: [
            user_repository_1.UserRepository,
            role_repository_1.RoleRepository,
            permission_repository_1.PermissionRepository,
            dept_repository_1.DeptRepository,
            menu_repository_1.MenuRepository,
            operation_log_repository_1.OperationLogRepository,
        ],
        exports: [
            typeorm_1.TypeOrmModule,
            user_repository_1.UserRepository,
            role_repository_1.RoleRepository,
            permission_repository_1.PermissionRepository,
            dept_repository_1.DeptRepository,
            menu_repository_1.MenuRepository,
            operation_log_repository_1.OperationLogRepository,
        ],
    })
], DatabaseModule);
