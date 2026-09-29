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
exports.CrmIntegrationInboundRequestEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let CrmIntegrationInboundRequestEntity = class CrmIntegrationInboundRequestEntity extends base_entity_1.BaseEntityModel {
};
exports.CrmIntegrationInboundRequestEntity = CrmIntegrationInboundRequestEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'client_id', type: 'bigint' }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "clientId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'key_id', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "keyId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_type', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "requestType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_request_id', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "sourceRequestId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_request_hash', type: 'char', length: 64 }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "sourceRequestHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'body_hash', type: 'char', length: 64 }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "bodyHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_json', type: 'longtext' }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "requestJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_ip', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationInboundRequestEntity.prototype, "requestIp", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'process_status', type: 'varchar', length: 32, default: 'accepted' }),
    __metadata("design:type", String)
], CrmIntegrationInboundRequestEntity.prototype, "processStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'failure_reason', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationInboundRequestEntity.prototype, "failureReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sync_record_type', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationInboundRequestEntity.prototype, "syncRecordType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sync_record_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationInboundRequestEntity.prototype, "syncRecordId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'processed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationInboundRequestEntity.prototype, "processedAt", void 0);
exports.CrmIntegrationInboundRequestEntity = CrmIntegrationInboundRequestEntity = __decorate([
    (0, typeorm_1.Entity)('biz_crm_integration_inbound_request'),
    (0, typeorm_1.Index)(['clientId', 'requestType', 'sourceRequestHash'], { unique: true }),
    (0, typeorm_1.Index)(['processStatus']),
    (0, typeorm_1.Index)(['createdAt'])
], CrmIntegrationInboundRequestEntity);
