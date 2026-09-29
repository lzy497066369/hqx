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
exports.EnterpriseFinanceRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
const financeAmountColumn = {
    nullable: true,
    precision: 20,
    scale: 2,
    transformer: {
        from: (value) => value === null ? null : Number(value),
        to: (value) => value,
    },
    type: 'decimal',
};
let EnterpriseFinanceRecordEntity = class EnterpriseFinanceRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseFinanceRecordEntity = EnterpriseFinanceRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseFinanceRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'record_type', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], EnterpriseFinanceRecordEntity.prototype, "recordType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "year", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "q", void 0);
__decorate([
    (0, typeorm_1.Column)(financeAmountColumn),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "xxsr", void 0);
__decorate([
    (0, typeorm_1.Column)(financeAmountColumn),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "zxc", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'net_assets' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "netAssets", void 0);
__decorate([
    (0, typeorm_1.Column)(financeAmountColumn),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "yffy", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'total_revenue' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "totalRevenue", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'main_business_income' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "mainBusinessIncome", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'high_tech_income' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "highTechIncome", void 0);
__decorate([
    (0, typeorm_1.Column)(financeAmountColumn),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "fz", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "fzl", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'lr_total' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "lrTotal", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'net_profit' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "netProfit", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_personnel_cost' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdPersonnelCost", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_direct_input' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdDirectInput", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_depreciation' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdDepreciation", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_intangible_amortization' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdIntangibleAmortization", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_design_fee' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdDesignFee", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_equipment_debugging_fee' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdEquipmentDebuggingFee", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_entrusted_development' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdEntrustedDevelopment", void 0);
__decorate([
    (0, typeorm_1.Column)({ ...financeAmountColumn, name: 'rd_other_expense' }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "rdOtherExpense", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_class', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "fileClass", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tax_category', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "taxCategory", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_path', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "filePath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseFinanceRecordEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseFinanceRecordEntity.prototype, "status", void 0);
exports.EnterpriseFinanceRecordEntity = EnterpriseFinanceRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_finance_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'recordType', 'status'])
], EnterpriseFinanceRecordEntity);
