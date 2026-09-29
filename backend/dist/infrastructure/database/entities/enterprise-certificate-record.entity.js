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
exports.EnterpriseCertificateRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseCertificateRecordEntity = class EnterpriseCertificateRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseCertificateRecordEntity = EnterpriseCertificateRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseCertificateRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zs_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseCertificateRecordEntity.prototype, "zsName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zs_class', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseCertificateRecordEntity.prototype, "zsClass", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'qualification_code', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseCertificateRecordEntity.prototype, "qualificationCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'valid_until', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseCertificateRecordEntity.prototype, "validUntil", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'zs_path', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseCertificateRecordEntity.prototype, "zsPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseCertificateRecordEntity.prototype, "status", void 0);
exports.EnterpriseCertificateRecordEntity = EnterpriseCertificateRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_certificate_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'status'])
], EnterpriseCertificateRecordEntity);
