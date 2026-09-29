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
exports.AiDraftEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let AiDraftEntity = class AiDraftEntity extends base_entity_1.BaseEntityModel {
};
exports.AiDraftEntity = AiDraftEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], AiDraftEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'task_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], AiDraftEntity.prototype, "taskId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'draft_type', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], AiDraftEntity.prototype, "draftType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'reviewing' }),
    __metadata("design:type", String)
], AiDraftEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_ids', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AiDraftEntity.prototype, "sourceIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'draft_payload', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], AiDraftEntity.prototype, "draftPayload", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'approved_record_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], AiDraftEntity.prototype, "approvedRecordId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_by', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], AiDraftEntity.prototype, "reviewedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reviewed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], AiDraftEntity.prototype, "reviewedAt", void 0);
exports.AiDraftEntity = AiDraftEntity = __decorate([
    (0, typeorm_1.Entity)('ai_drafts'),
    (0, typeorm_1.Index)(['enterpriseId', 'draftType', 'status']),
    (0, typeorm_1.Index)(['taskId'])
], AiDraftEntity);
