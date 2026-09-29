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
exports.EnterprisePersonEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
const enterprise_entity_1 = require("./enterprise.entity");
const user_entity_1 = require("./user.entity");
let EnterprisePersonEntity = class EnterprisePersonEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterprisePersonEntity = EnterprisePersonEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterprisePersonEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tyc_person_id', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "tycPersonId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], EnterprisePersonEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, default: '' }),
    __metadata("design:type", String)
], EnterprisePersonEntity.prototype, "position", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'person_type', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "personType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_legal_person', type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], EnterprisePersonEntity.prototype, "isLegalPerson", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'account_user_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "accountUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "source", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'extra_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "extraJson", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => enterprise_entity_1.EnterpriseEntity, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'enterprise_id' }),
    __metadata("design:type", enterprise_entity_1.EnterpriseEntity)
], EnterprisePersonEntity.prototype, "enterprise", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.UserEntity, {
        onDelete: 'SET NULL',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'account_user_id' }),
    __metadata("design:type", Object)
], EnterprisePersonEntity.prototype, "accountUser", void 0);
exports.EnterprisePersonEntity = EnterprisePersonEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_person'),
    (0, typeorm_1.Index)(['enterpriseId', 'name', 'position'], { unique: true }),
    (0, typeorm_1.Index)(['tycPersonId']),
    (0, typeorm_1.Index)(['accountUserId'])
], EnterprisePersonEntity);
