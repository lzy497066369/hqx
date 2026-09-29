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
exports.DeclarationMaterialCheckEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let DeclarationMaterialCheckEntity = class DeclarationMaterialCheckEntity extends base_entity_1.BaseEntityModel {
};
exports.DeclarationMaterialCheckEntity = DeclarationMaterialCheckEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], DeclarationMaterialCheckEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], DeclarationMaterialCheckEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'declaration_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckEntity.prototype, "declarationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'requirement_id', type: 'bigint' }),
    __metadata("design:type", String)
], DeclarationMaterialCheckEntity.prototype, "requirementId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'check_status', type: 'varchar', length: 32, default: 'missing' }),
    __metadata("design:type", String)
], DeclarationMaterialCheckEntity.prototype, "checkStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_items', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], DeclarationMaterialCheckEntity.prototype, "totalItems", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'passed_items', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], DeclarationMaterialCheckEntity.prototype, "passedItems", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'missing_items', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], DeclarationMaterialCheckEntity.prototype, "missingItems", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'readiness_score', type: 'decimal', precision: 6, scale: 2, default: 0 }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckEntity.prototype, "readinessScore", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'risk_level', type: 'varchar', length: 32, default: 'high' }),
    __metadata("design:type", String)
], DeclarationMaterialCheckEntity.prototype, "riskLevel", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'summary_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationMaterialCheckEntity.prototype, "summaryJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'checked_at', type: 'datetime' }),
    __metadata("design:type", Date)
], DeclarationMaterialCheckEntity.prototype, "checkedAt", void 0);
exports.DeclarationMaterialCheckEntity = DeclarationMaterialCheckEntity = __decorate([
    (0, typeorm_1.Entity)('biz_declaration_material_check'),
    (0, typeorm_1.Index)(['enterpriseId']),
    (0, typeorm_1.Index)(['projectId']),
    (0, typeorm_1.Index)(['declarationId']),
    (0, typeorm_1.Index)(['requirementId']),
    (0, typeorm_1.Index)(['checkedAt'])
], DeclarationMaterialCheckEntity);
