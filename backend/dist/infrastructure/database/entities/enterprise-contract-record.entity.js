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
exports.EnterpriseContractRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseContractRecordEntity = class EnterpriseContractRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseContractRecordEntity = EnterpriseContractRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseContractRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'record_type', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], EnterpriseContractRecordEntity.prototype, "recordType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ht_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "htName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ht_num', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "htNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'kh_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "khName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'qd_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "qdDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ht_money', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "htMoney", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ht_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "htStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'start_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'end_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ht_des', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "htDes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ht_path', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "htPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fp_num', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "fpNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ht_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "htId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fp_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "fpDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fp_money', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "fpMoney", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fp_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "fpStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zf_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "zfDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fp_path', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseContractRecordEntity.prototype, "fpPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseContractRecordEntity.prototype, "status", void 0);
exports.EnterpriseContractRecordEntity = EnterpriseContractRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_contract_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'recordType', 'status'])
], EnterpriseContractRecordEntity);
