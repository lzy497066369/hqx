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
exports.CrmIntegrationOutboxTaskEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let CrmIntegrationOutboxTaskEntity = class CrmIntegrationOutboxTaskEntity extends base_entity_1.BaseEntityModel {
};
exports.CrmIntegrationOutboxTaskEntity = CrmIntegrationOutboxTaskEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'inbound_request_id', type: 'bigint' }),
    __metadata("design:type", String)
], CrmIntegrationOutboxTaskEntity.prototype, "inboundRequestId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_type', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], CrmIntegrationOutboxTaskEntity.prototype, "requestType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'pending' }),
    __metadata("design:type", String)
], CrmIntegrationOutboxTaskEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'attempt_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CrmIntegrationOutboxTaskEntity.prototype, "attemptCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'available_at', type: 'datetime' }),
    __metadata("design:type", Date)
], CrmIntegrationOutboxTaskEntity.prototype, "availableAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'locked_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationOutboxTaskEntity.prototype, "lockedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'completed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationOutboxTaskEntity.prototype, "completedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_error', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationOutboxTaskEntity.prototype, "lastError", void 0);
exports.CrmIntegrationOutboxTaskEntity = CrmIntegrationOutboxTaskEntity = __decorate([
    (0, typeorm_1.Entity)('biz_crm_integration_outbox_task'),
    (0, typeorm_1.Index)(['status', 'availableAt']),
    (0, typeorm_1.Index)(['inboundRequestId'], { unique: true })
], CrmIntegrationOutboxTaskEntity);
