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
exports.EnterpriseProfileStatEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseProfileStatEntity = class EnterpriseProfileStatEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseProfileStatEntity = EnterpriseProfileStatEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseProfileStatEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_modules', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatEntity.prototype, "totalModules", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'completed_modules', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatEntity.prototype, "completedModules", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'total_records', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatEntity.prototype, "totalRecords", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'attachment_records', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], EnterpriseProfileStatEntity.prototype, "attachmentRecords", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'missing_modules', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseProfileStatEntity.prototype, "missingModules", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'completeness_rate', type: 'decimal', precision: 6, scale: 2, default: 0 }),
    __metadata("design:type", Object)
], EnterpriseProfileStatEntity.prototype, "completenessRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'health_score', type: 'decimal', precision: 6, scale: 2, default: 0 }),
    __metadata("design:type", Object)
], EnterpriseProfileStatEntity.prototype, "healthScore", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'summary_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseProfileStatEntity.prototype, "summaryJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'calculated_at', type: 'datetime' }),
    __metadata("design:type", Date)
], EnterpriseProfileStatEntity.prototype, "calculatedAt", void 0);
exports.EnterpriseProfileStatEntity = EnterpriseProfileStatEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_profile_stat'),
    (0, typeorm_1.Index)(['enterpriseId'], { unique: true }),
    (0, typeorm_1.Index)(['calculatedAt'])
], EnterpriseProfileStatEntity);
