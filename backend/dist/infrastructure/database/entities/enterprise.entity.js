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
exports.EnterpriseEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseEntity = class EnterpriseEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseEntity = EnterpriseEntity;
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], EnterpriseEntity.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], EnterpriseEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'short_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "shortName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'credit_code', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], EnterpriseEntity.prototype, "creditCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'legal_person', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "legalPerson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'contact_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "contactName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'contact_phone', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "contactPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'contact_email', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "contactEmail", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'industry', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "industry", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_type', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "enterpriseType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'province', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "province", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'city', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'district', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "district", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'address', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'profile_status', type: 'varchar', length: 32, default: 'draft' }),
    __metadata("design:type", String)
], EnterpriseEntity.prototype, "profileStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "source", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseEntity.prototype, "remark", void 0);
exports.EnterpriseEntity = EnterpriseEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise'),
    (0, typeorm_1.Index)(['code'], { unique: true }),
    (0, typeorm_1.Index)(['creditCode'], { unique: true })
], EnterpriseEntity);
