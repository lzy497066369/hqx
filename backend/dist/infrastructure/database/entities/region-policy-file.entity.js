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
exports.RegionPolicyFileEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let RegionPolicyFileEntity = class RegionPolicyFileEntity extends base_entity_1.BaseEntityModel {
};
exports.RegionPolicyFileEntity = RegionPolicyFileEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'region_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "regionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "regionName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "projectName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'policy_category', type: 'varchar', length: 32, default: 'notice' }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "policyCategory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'incomplete' }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "content", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'start_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'end_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'subsidy_amount_min',
        type: 'decimal',
        precision: 12,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "subsidyAmountMin", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'subsidy_amount_max',
        type: 'decimal',
        precision: 12,
        scale: 2,
        nullable: true,
    }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "subsidyAmountMax", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'subsidy_text', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "subsidyText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'application_level', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "applicationLevel", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'condition_text', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "conditionText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'material_text', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "materialText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'target_objects', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "targetObjects", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'official_file_url',
        type: 'varchar',
        length: 500,
        nullable: true,
    }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "officialFileUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_run_item_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "sourceRunItemId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'official_source_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "officialSourceName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'official_publish_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "officialPublishDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'document_no', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "documentNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'issuing_agency', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "issuingAgency", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_hash', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "sourceHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'imported_by_ai', type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], RegionPolicyFileEntity.prototype, "importedByAi", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ai_confidence', type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "aiConfidence", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_url', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "fileUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "fileName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'template_file_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "templateFileId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'template_file_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "templateFileName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'owner_user_id', type: 'bigint' }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "ownerUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'owner_name', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], RegionPolicyFileEntity.prototype, "ownerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], RegionPolicyFileEntity.prototype, "remark", void 0);
exports.RegionPolicyFileEntity = RegionPolicyFileEntity = __decorate([
    (0, typeorm_1.Entity)('biz_region_policy_file'),
    (0, typeorm_1.Index)(['regionId']),
    (0, typeorm_1.Index)(['projectId']),
    (0, typeorm_1.Index)(['status']),
    (0, typeorm_1.Index)(['templateFileId'])
], RegionPolicyFileEntity);
