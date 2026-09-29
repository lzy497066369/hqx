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
exports.PolicyCollectJobEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let PolicyCollectJobEntity = class PolicyCollectJobEntity extends base_entity_1.BaseEntityModel {
};
exports.PolicyCollectJobEntity = PolicyCollectJobEntity;
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PolicyCollectJobEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], PolicyCollectJobEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PolicyCollectJobEntity.prototype, "projectName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "regionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PolicyCollectJobEntity.prototype, "regionName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_scope', type: 'varchar', length: 16, default: 'district' }),
    __metadata("design:type", String)
], PolicyCollectJobEntity.prototype, "regionScope", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'policy_category', type: 'varchar', length: 32, default: 'notice' }),
    __metadata("design:type", String)
], PolicyCollectJobEntity.prototype, "policyCategory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "keywords", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'department_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "departmentName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'official_domain_rules', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "officialDomainRules", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'cron_expression', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "cronExpression", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], PolicyCollectJobEntity.prototype, "enabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_run_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "lastRunAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'next_run_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "nextRunAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'owner_user_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "ownerUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'owner_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectJobEntity.prototype, "ownerName", void 0);
exports.PolicyCollectJobEntity = PolicyCollectJobEntity = __decorate([
    (0, typeorm_1.Entity)('policy_collect_jobs'),
    (0, typeorm_1.Index)(['projectId']),
    (0, typeorm_1.Index)(['regionId']),
    (0, typeorm_1.Index)(['enabled'])
], PolicyCollectJobEntity);
