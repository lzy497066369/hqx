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
exports.PolicyCollectRunItemEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let PolicyCollectRunItemEntity = class PolicyCollectRunItemEntity extends base_entity_1.BaseEntityModel {
};
exports.PolicyCollectRunItemEntity = PolicyCollectRunItemEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'run_id', type: 'bigint' }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "runId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'job_id', type: 'bigint' }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "jobId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "projectName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "regionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "regionName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'policy_category', type: 'varchar', length: 32, default: 'notice' }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "policyCategory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'official_url', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "officialUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'issuing_agency', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "issuingAgency", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'document_no', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "documentNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'publish_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "publishDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "summary", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'raw_text', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "rawText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'structured_result', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "structuredResult", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'content_hash', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "contentHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'attachment_url', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "attachmentUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'attachment_hash', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "attachmentHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'official_verified', type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunItemEntity.prototype, "officialVerified", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'official_confidence', type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "officialConfidence", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'compare_status', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "compareStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'matched_policy_file_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "matchedPolicyFileId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ai_reason', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "aiReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'pending_review' }),
    __metadata("design:type", String)
], PolicyCollectRunItemEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ai_task_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "aiTaskId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_by', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "reviewedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunItemEntity.prototype, "reviewedAt", void 0);
exports.PolicyCollectRunItemEntity = PolicyCollectRunItemEntity = __decorate([
    (0, typeorm_1.Entity)('policy_collect_run_items'),
    (0, typeorm_1.Index)(['runId']),
    (0, typeorm_1.Index)(['jobId']),
    (0, typeorm_1.Index)(['projectId']),
    (0, typeorm_1.Index)(['regionId']),
    (0, typeorm_1.Index)(['compareStatus']),
    (0, typeorm_1.Index)(['status'])
], PolicyCollectRunItemEntity);
