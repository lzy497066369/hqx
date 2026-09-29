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
exports.EnterpriseProfileStatItemEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseProfileStatItemEntity = class EnterpriseProfileStatItemEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseProfileStatItemEntity = EnterpriseProfileStatItemEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'stat_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseProfileStatItemEntity.prototype, "statId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseProfileStatItemEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'module_key', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], EnterpriseProfileStatItemEntity.prototype, "moduleKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tab_key', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], EnterpriseProfileStatItemEntity.prototype, "tabKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'module_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], EnterpriseProfileStatItemEntity.prototype, "moduleName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'item_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], EnterpriseProfileStatItemEntity.prototype, "itemName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'record_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatItemEntity.prototype, "recordCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'attachment_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatItemEntity.prototype, "attachmentCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'required_min_count', type: 'int', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatItemEntity.prototype, "requiredMinCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_completed', type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatItemEntity.prototype, "isCompleted", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'missing_fields', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseProfileStatItemEntity.prototype, "missingFields", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 6, scale: 2, default: 0 }),
    __metadata("design:type", Object)
], EnterpriseProfileStatItemEntity.prototype, "score", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseProfileStatItemEntity.prototype, "summary", void 0);
exports.EnterpriseProfileStatItemEntity = EnterpriseProfileStatItemEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_profile_stat_item'),
    (0, typeorm_1.Index)(['statId', 'moduleKey', 'tabKey'], { unique: true }),
    (0, typeorm_1.Index)(['enterpriseId']),
    (0, typeorm_1.Index)(['moduleKey', 'tabKey'])
], EnterpriseProfileStatItemEntity);
