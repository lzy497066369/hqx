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
exports.ClientDeclarationEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let ClientDeclarationEntity = class ClientDeclarationEntity extends base_entity_1.BaseEntityModel {
};
exports.ClientDeclarationEntity = ClientDeclarationEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'declaration_no', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], ClientDeclarationEntity.prototype, "declarationNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], ClientDeclarationEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], ClientDeclarationEntity.prototype, "enterpriseName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], ClientDeclarationEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], ClientDeclarationEntity.prototype, "projectName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'policy_type', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "policyType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'policy_file_ids', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "policyFileIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'declaration_region_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "declarationRegionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'scheme_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "schemeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'scheme_version', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "schemeVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'draft' }),
    __metadata("design:type", String)
], ClientDeclarationEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'current_node_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "currentNodeName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], ClientDeclarationEntity.prototype, "progress", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "deadline", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'missing_material_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], ClientDeclarationEntity.prototype, "missingMaterialCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'rejected_reason', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "rejectedReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'submit_time', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "submitTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'snapshot_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], ClientDeclarationEntity.prototype, "snapshotJson", void 0);
exports.ClientDeclarationEntity = ClientDeclarationEntity = __decorate([
    (0, typeorm_1.Entity)('biz_client_declaration'),
    (0, typeorm_1.Index)(['enterpriseId']),
    (0, typeorm_1.Index)(['projectId']),
    (0, typeorm_1.Index)(['enterpriseId', 'projectId', 'declarationRegionId']),
    (0, typeorm_1.Index)(['status']),
    (0, typeorm_1.Index)(['declarationNo'], { unique: true })
], ClientDeclarationEntity);
