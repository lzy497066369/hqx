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
exports.EnterpriseMaterialParseErrorEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseMaterialParseErrorEntity = class EnterpriseMaterialParseErrorEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseMaterialParseErrorEntity = EnterpriseMaterialParseErrorEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseMaterialParseErrorEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'material_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseMaterialParseErrorEntity.prototype, "materialId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sheet_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialParseErrorEntity.prototype, "sheetName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'row_number', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialParseErrorEntity.prototype, "rowNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'field_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialParseErrorEntity.prototype, "fieldName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'raw_value', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialParseErrorEntity.prototype, "rawValue", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_message', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], EnterpriseMaterialParseErrorEntity.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseMaterialParseErrorEntity.prototype, "suggestion", void 0);
exports.EnterpriseMaterialParseErrorEntity = EnterpriseMaterialParseErrorEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_material_parse_error'),
    (0, typeorm_1.Index)(['enterpriseId', 'materialId'])
], EnterpriseMaterialParseErrorEntity);
