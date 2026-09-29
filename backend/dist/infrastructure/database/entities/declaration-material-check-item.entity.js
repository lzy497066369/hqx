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
exports.DeclarationMaterialCheckItemEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let DeclarationMaterialCheckItemEntity = class DeclarationMaterialCheckItemEntity extends base_entity_1.BaseEntityModel {
};
exports.DeclarationMaterialCheckItemEntity = DeclarationMaterialCheckItemEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'check_id', type: 'bigint' }),
    __metadata("design:type", String)
], DeclarationMaterialCheckItemEntity.prototype, "checkId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'requirement_item_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckItemEntity.prototype, "requirementItemId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'module_key', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], DeclarationMaterialCheckItemEntity.prototype, "moduleKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tab_key', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], DeclarationMaterialCheckItemEntity.prototype, "tabKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'item_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], DeclarationMaterialCheckItemEntity.prototype, "itemName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'required_count', type: 'int', default: 1 }),
    __metadata("design:type", Number)
], DeclarationMaterialCheckItemEntity.prototype, "requiredCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'matched_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], DeclarationMaterialCheckItemEntity.prototype, "matchedCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'matched_record_ids', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckItemEntity.prototype, "matchedRecordIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'missing_fields', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckItemEntity.prototype, "missingFields", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'attachment_missing', type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], DeclarationMaterialCheckItemEntity.prototype, "attachmentMissing", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'check_status', type: 'varchar', length: 32, default: 'missing' }),
    __metadata("design:type", String)
], DeclarationMaterialCheckItemEntity.prototype, "checkStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckItemEntity.prototype, "suggestion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 6, scale: 2, default: 0 }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckItemEntity.prototype, "score", void 0);
exports.DeclarationMaterialCheckItemEntity = DeclarationMaterialCheckItemEntity = __decorate([
    (0, typeorm_1.Entity)('biz_declaration_material_check_item'),
    (0, typeorm_1.Index)(['checkId']),
    (0, typeorm_1.Index)(['requirementItemId']),
    (0, typeorm_1.Index)(['moduleKey', 'tabKey'])
], DeclarationMaterialCheckItemEntity);
