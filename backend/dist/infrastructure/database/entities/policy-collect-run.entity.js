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
exports.PolicyCollectRunEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let PolicyCollectRunEntity = class PolicyCollectRunEntity extends base_entity_1.BaseEntityModel {
};
exports.PolicyCollectRunEntity = PolicyCollectRunEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'job_id', type: 'bigint' }),
    __metadata("design:type", String)
], PolicyCollectRunEntity.prototype, "jobId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'job_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PolicyCollectRunEntity.prototype, "jobName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'pending' }),
    __metadata("design:type", String)
], PolicyCollectRunEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'current_step', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunEntity.prototype, "currentStep", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunEntity.prototype, "progress", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'step_message', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunEntity.prototype, "stepMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'started_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunEntity.prototype, "startedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'finished_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunEntity.prototype, "finishedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'searched_keywords', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunEntity.prototype, "searchedKeywords", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunEntity.prototype, "totalCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'new_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunEntity.prototype, "newCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'changed_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunEntity.prototype, "changedCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'same_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunEntity.prototype, "sameCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'uncertain_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunEntity.prototype, "uncertainCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ignored_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectRunEntity.prototype, "ignoredCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_message', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunEntity.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ai_task_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectRunEntity.prototype, "aiTaskId", void 0);
exports.PolicyCollectRunEntity = PolicyCollectRunEntity = __decorate([
    (0, typeorm_1.Entity)('policy_collect_runs'),
    (0, typeorm_1.Index)(['jobId']),
    (0, typeorm_1.Index)(['status'])
], PolicyCollectRunEntity);
