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
exports.AiTaskEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let AiTaskEntity = class AiTaskEntity extends base_entity_1.BaseEntityModel {
};
exports.AiTaskEntity = AiTaskEntity;
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], AiTaskEntity.prototype, "scene", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'biz_type', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], AiTaskEntity.prototype, "bizType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'biz_id', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], AiTaskEntity.prototype, "bizId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'pending' }),
    __metadata("design:type", String)
], AiTaskEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'input_snapshot', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], AiTaskEntity.prototype, "inputSnapshot", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'result_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], AiTaskEntity.prototype, "resultId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_message', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AiTaskEntity.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], AiTaskEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'finished_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], AiTaskEntity.prototype, "finishedAt", void 0);
exports.AiTaskEntity = AiTaskEntity = __decorate([
    (0, typeorm_1.Entity)('ai_tasks'),
    (0, typeorm_1.Index)(['scene']),
    (0, typeorm_1.Index)(['bizType', 'bizId']),
    (0, typeorm_1.Index)(['status'])
], AiTaskEntity);
