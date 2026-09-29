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
exports.EnterpriseEmployeeRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseEmployeeRecordEntity = class EnterpriseEmployeeRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseEmployeeRecordEntity = EnterpriseEmployeeRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseEmployeeRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_sex', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygSex", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_lx', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygLx", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_xl', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygXl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_zc', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygZc", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_nl', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygNl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'id_card', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "idCard", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "department", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "position", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'entry_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "entryDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_active', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_kjyf', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "isKjyf", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'rd_projects', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "rdProjects", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'annual_work_days', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "annualWorkDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_wj', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygWj", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_lxgg', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygLxgg", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_qr', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygQr", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'yg_files', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "ygFiles", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'labor_contract_file', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "laborContractFile", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'social_security_file', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "socialSecurityFile", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'education_file', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "educationFile", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'title_file', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "titleFile", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEmployeeRecordEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseEmployeeRecordEntity.prototype, "status", void 0);
exports.EnterpriseEmployeeRecordEntity = EnterpriseEmployeeRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_employee_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'status'])
], EnterpriseEmployeeRecordEntity);
