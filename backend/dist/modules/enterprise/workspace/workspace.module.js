"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnterpriseWorkspaceModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const client_declaration_entity_1 = require("../../../infrastructure/database/entities/client-declaration.entity");
const enterprise_contact_entity_1 = require("../../../infrastructure/database/entities/enterprise-contact.entity");
const enterprise_basic_info_entity_1 = require("../../../infrastructure/database/entities/enterprise-basic-info.entity");
const enterprise_person_entity_1 = require("../../../infrastructure/database/entities/enterprise-person.entity");
const enterprise_finance_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-finance-record.entity");
const enterprise_employee_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-employee-record.entity");
const enterprise_profile_stat_entity_1 = require("../../../infrastructure/database/entities/enterprise-profile-stat.entity");
const enterprise_profile_stat_item_entity_1 = require("../../../infrastructure/database/entities/enterprise-profile-stat-item.entity");
const enterprise_property_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-property-record.entity");
const enterprise_account_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-account-record.entity");
const enterprise_certificate_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-certificate-record.entity");
const enterprise_contract_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-contract-record.entity");
const enterprise_document_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-document-record.entity");
const enterprise_photo_record_entity_1 = require("../../../infrastructure/database/entities/enterprise-photo-record.entity");
const enterprise_material_parse_error_entity_1 = require("../../../infrastructure/database/entities/enterprise-material-parse-error.entity");
const enterprise_material_entity_1 = require("../../../infrastructure/database/entities/enterprise-material.entity");
const declaration_material_check_entity_1 = require("../../../infrastructure/database/entities/declaration-material-check.entity");
const declaration_scheme_entity_1 = require("../../../infrastructure/database/entities/declaration-scheme.entity");
const declaration_preset_entity_1 = require("../../../infrastructure/database/entities/declaration-preset.entity");
const policy_project_entity_1 = require("../../../infrastructure/database/entities/policy-project.entity");
const region_policy_file_entity_1 = require("../../../infrastructure/database/entities/region-policy-file.entity");
const region_entity_1 = require("../../../infrastructure/database/entities/region.entity");
const operation_log_entity_1 = require("../../../infrastructure/database/entities/operation-log.entity");
const auth_module_1 = require("../../auth/auth.module");
const client_module_1 = require("../../client/client.module");
const profile_module_1 = require("../profile/profile.module");
const workspace_controller_1 = require("./workspace.controller");
const workspace_service_1 = require("./workspace.service");
let EnterpriseWorkspaceModule = class EnterpriseWorkspaceModule {
};
exports.EnterpriseWorkspaceModule = EnterpriseWorkspaceModule;
exports.EnterpriseWorkspaceModule = EnterpriseWorkspaceModule = __decorate([
    (0, common_1.Module)({
        imports: [
            auth_module_1.AuthModule,
            client_module_1.ClientModule,
            profile_module_1.EnterpriseProfileModule,
            typeorm_1.TypeOrmModule.forFeature([
                client_declaration_entity_1.ClientDeclarationEntity,
                enterprise_contact_entity_1.EnterpriseContactEntity,
                enterprise_basic_info_entity_1.EnterpriseBasicInfoEntity,
                enterprise_person_entity_1.EnterprisePersonEntity,
                enterprise_finance_record_entity_1.EnterpriseFinanceRecordEntity,
                enterprise_employee_record_entity_1.EnterpriseEmployeeRecordEntity,
                enterprise_profile_stat_entity_1.EnterpriseProfileStatEntity,
                enterprise_profile_stat_item_entity_1.EnterpriseProfileStatItemEntity,
                enterprise_property_record_entity_1.EnterprisePropertyRecordEntity,
                enterprise_account_record_entity_1.EnterpriseAccountRecordEntity,
                enterprise_certificate_record_entity_1.EnterpriseCertificateRecordEntity,
                enterprise_contract_record_entity_1.EnterpriseContractRecordEntity,
                enterprise_document_record_entity_1.EnterpriseDocumentRecordEntity,
                enterprise_photo_record_entity_1.EnterprisePhotoRecordEntity,
                enterprise_material_parse_error_entity_1.EnterpriseMaterialParseErrorEntity,
                enterprise_material_entity_1.EnterpriseMaterialEntity,
                declaration_material_check_entity_1.DeclarationMaterialCheckEntity,
                declaration_scheme_entity_1.DeclarationSchemeEntity,
                declaration_preset_entity_1.DeclarationPresetEntity,
                policy_project_entity_1.PolicyProjectEntity,
                region_policy_file_entity_1.RegionPolicyFileEntity,
                region_entity_1.RegionEntity,
                operation_log_entity_1.OperationLogEntity,
            ]),
        ],
        controllers: [workspace_controller_1.EnterpriseWorkspaceController],
        providers: [workspace_service_1.EnterpriseWorkspaceService],
    })
], EnterpriseWorkspaceModule);
