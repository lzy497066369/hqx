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
exports.EnterpriseMaterialEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseMaterialEntity = class EnterpriseMaterialEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseMaterialEntity = EnterpriseMaterialEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseMaterialEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'template_id', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialEntity.prototype, "templateId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'template_name',
        type: 'varchar',
        length: 128,
        nullable: true,
    }),
    __metadata("design:type", Object)
], EnterpriseMaterialEntity.prototype, "templateName", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'material_type',
        type: 'varchar',
        length: 64,
        nullable: true,
    }),
    __metadata("design:type", Object)
], EnterpriseMaterialEntity.prototype, "materialType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialEntity.prototype, "fileName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_path', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialEntity.prototype, "filePath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'uploaded' }),
    __metadata("design:type", String)
], EnterpriseMaterialEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseMaterialEntity.prototype, "errorCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialEntity.prototype, "remark", void 0);
exports.EnterpriseMaterialEntity = EnterpriseMaterialEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_material'),
    (0, typeorm_1.Index)(['enterpriseId'])
], EnterpriseMaterialEntity);
