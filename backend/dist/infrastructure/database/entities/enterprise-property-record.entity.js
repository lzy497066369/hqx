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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnterprisePropertyRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterprisePropertyRecordEntity = class EnterprisePropertyRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterprisePropertyRecordEntity = EnterprisePropertyRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterprisePropertyRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'record_type', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], EnterprisePropertyRecordEntity.prototype, "recordType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ip_code', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "ipCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'soft_work_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "softWorkName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'soft_work_type', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "softWorkType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'soft_work_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "softWorkStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'soft_work_num', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "softWorkNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'apply_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "applyDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'authorize_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "authorizeDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'obtain_method', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "obtainMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "inventor", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'soft_work_file', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "softWorkFile", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ip_level', type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "ipLevel", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'right_holder', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "rightHolder", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_core_ip', type: 'tinyint', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "isCoreIp", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'advanced_degree',
        type: 'varchar',
        length: 255,
        nullable: true,
    }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "advancedDegree", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'support_effect', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "supportEffect", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ip_tech_category', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "ipTechCategory", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ky_project_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "kyProjectName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ky_project_num', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "kyProjectNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ky_project_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "kyProjectStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'init_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "initDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'end_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ky_project_leader', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "kyProjectLeader", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_type', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "projectType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fund_source', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "fundSource", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fund_amount', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "fundAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'lxbg_file', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "lxbgFile", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ky_project_des', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "kyProjectDes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'rd_budget', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "rdBudget", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'rd_expense_total', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "rdExpenseTotal", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'rd_organization_method',
        type: 'text',
        nullable: true,
    }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "rdOrganizationMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'core_technology', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "coreTechnology", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'innovation_points', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "innovationPoints", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'stage_result', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "stageResult", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ps_code', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "psCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ps_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "psName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tech_field', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "techField", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tech_source', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "techSource", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_year_income', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "lastYearIncome", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'high_tech_income', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "highTechIncome", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tech_description', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "techDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tech_index', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "techIndex", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'competitive_advantage', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "competitiveAdvantage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'transformation_code', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "transformationCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'transformation_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "transformationName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'transformation_year', type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "transformationYear", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'transformation_method', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "transformationMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'transformation_income', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "transformationIncome", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'customer_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "customerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'application_scene', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "applicationScene", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'proof_files', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "proofFiles", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'related_rd_ids', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "relatedRdIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'related_ip_ids', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "relatedIpIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'related_ps_ids', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "relatedPsIds", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'related_transformation_ids',
        type: 'text',
        nullable: true,
    }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "relatedTransformationIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'related_contract_ids', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "relatedContractIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'related_invoice_ids', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "relatedInvoiceIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePropertyRecordEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterprisePropertyRecordEntity.prototype, "status", void 0);
exports.EnterprisePropertyRecordEntity = EnterprisePropertyRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_property_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'recordType', 'status'])
], EnterprisePropertyRecordEntity);
