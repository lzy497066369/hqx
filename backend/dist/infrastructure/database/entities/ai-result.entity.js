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
exports.AiResultEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let AiResultEntity = class AiResultEntity extends base_entity_1.BaseEntityModel {
};
exports.AiResultEntity = AiResultEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'task_id', type: 'bigint' }),
    __metadata("design:type", String)
], AiResultEntity.prototype, "taskId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], AiResultEntity.prototype, "scene", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AiResultEntity.prototype, "summary", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'structured_result', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], AiResultEntity.prototype, "structuredResult", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], AiResultEntity.prototype, "confidence", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'draft' }),
    __metadata("design:type", String)
], AiResultEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'confirmed_by', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], AiResultEntity.prototype, "confirmedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'confirmed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], AiResultEntity.prototype, "confirmedAt", void 0);
exports.AiResultEntity = AiResultEntity = __decorate([
    (0, typeorm_1.Entity)('ai_results'),
    (0, typeorm_1.Index)(['taskId']),
    (0, typeorm_1.Index)(['scene']),
    (0, typeorm_1.Index)(['status'])
], AiResultEntity);
