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
exports.OperationLogEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let OperationLogEntity = class OperationLogEntity extends base_entity_1.BaseEntityModel {
};
exports.OperationLogEntity = OperationLogEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', type: 'bigint', nullable: true }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "userName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'real_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "realName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'module', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], OperationLogEntity.prototype, "module", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'action', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], OperationLogEntity.prototype, "action", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'biz_id', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "bizId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_path', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "requestPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "method", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'params_text', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "paramsText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'result_text', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "resultText", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'success', type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], OperationLogEntity.prototype, "success", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_message', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], OperationLogEntity.prototype, "cost", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "ip", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_agent', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], OperationLogEntity.prototype, "userAgent", void 0);
exports.OperationLogEntity = OperationLogEntity = __decorate([
    (0, typeorm_1.Entity)('sys_operation_log')
], OperationLogEntity);
