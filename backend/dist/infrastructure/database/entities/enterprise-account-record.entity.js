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
exports.EnterpriseAccountRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseAccountRecordEntity = class EnterpriseAccountRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseAccountRecordEntity = EnterpriseAccountRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseAccountRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'pt_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "ptName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'pt_url', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "ptUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zh_type', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "zhType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zh_number', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "zhNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zh_password', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "zhPassword", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "charge", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'b_phone', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "bPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'b_email', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "bEmail", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zh_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "zhStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "gsbm", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'end_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseAccountRecordEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseAccountRecordEntity.prototype, "status", void 0);
exports.EnterpriseAccountRecordEntity = EnterpriseAccountRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_account_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'status'])
], EnterpriseAccountRecordEntity);
