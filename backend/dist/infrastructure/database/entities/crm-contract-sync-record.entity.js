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
exports.CrmContractSyncRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let CrmContractSyncRecordEntity = class CrmContractSyncRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.CrmContractSyncRecordEntity = CrmContractSyncRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'source_request_id', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], CrmContractSyncRecordEntity.prototype, "sourceRequestId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_record_id', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "sourceRecordId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_updated_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "sourceUpdatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_version', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "sourceVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'event_type', type: 'varchar', length: 32, default: 'created' }),
    __metadata("design:type", String)
], CrmContractSyncRecordEntity.prototype, "eventType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sequence_no', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "sequenceNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'contract_no', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "contractNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'customer_contract_no', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "customerContractNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'vendor_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "vendorName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'contract_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "contractName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'account_manager_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "accountManagerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'company_name', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], CrmContractSyncRecordEntity.prototype, "companyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "enterpriseName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'import_result_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "importResultJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'payload_json', type: 'longtext' }),
    __metadata("design:type", String)
], CrmContractSyncRecordEntity.prototype, "payloadJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'process_status', type: 'varchar', length: 32, default: 'received' }),
    __metadata("design:type", String)
], CrmContractSyncRecordEntity.prototype, "processStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'failure_reason', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "failureReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'retry_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CrmContractSyncRecordEntity.prototype, "retryCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_processed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmContractSyncRecordEntity.prototype, "lastProcessedAt", void 0);
exports.CrmContractSyncRecordEntity = CrmContractSyncRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_crm_contract_sync_record'),
    (0, typeorm_1.Index)(['sourceRequestId'], { unique: true }),
    (0, typeorm_1.Index)(['sourceRecordId']),
    (0, typeorm_1.Index)(['contractNo']),
    (0, typeorm_1.Index)(['sourceUpdatedAt']),
    (0, typeorm_1.Index)(['eventType']),
    (0, typeorm_1.Index)(['companyName']),
    (0, typeorm_1.Index)(['enterpriseId']),
    (0, typeorm_1.Index)(['processStatus'])
], CrmContractSyncRecordEntity);
