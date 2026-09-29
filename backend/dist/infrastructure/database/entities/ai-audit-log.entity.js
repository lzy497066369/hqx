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
exports.AiAuditLogEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let AiAuditLogEntity = class AiAuditLogEntity extends base_entity_1.BaseEntityModel {
};
exports.AiAuditLogEntity = AiAuditLogEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'task_id', type: 'bigint' }),
    __metadata("design:type", String)
], AiAuditLogEntity.prototype, "taskId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], AiAuditLogEntity.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], AiAuditLogEntity.prototype, "model", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'longtext' }),
    __metadata("design:type", String)
], AiAuditLogEntity.prototype, "prompt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'raw_response', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], AiAuditLogEntity.prototype, "rawResponse", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'token_usage', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AiAuditLogEntity.prototype, "tokenUsage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'duration_ms', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], AiAuditLogEntity.prototype, "durationMs", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_message', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AiAuditLogEntity.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 6, nullable: true }),
    __metadata("design:type", Object)
], AiAuditLogEntity.prototype, "cost", void 0);
exports.AiAuditLogEntity = AiAuditLogEntity = __decorate([
    (0, typeorm_1.Entity)('ai_audit_logs'),
    (0, typeorm_1.Index)(['taskId']),
    (0, typeorm_1.Index)(['provider'])
], AiAuditLogEntity);
