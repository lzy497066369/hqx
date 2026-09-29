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
exports.CrmExecutionOrderSyncRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let CrmExecutionOrderSyncRecordEntity = class CrmExecutionOrderSyncRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.CrmExecutionOrderSyncRecordEntity = CrmExecutionOrderSyncRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'source_request_id', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], CrmExecutionOrderSyncRecordEntity.prototype, "sourceRequestId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_record_id', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "sourceRecordId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_updated_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "sourceUpdatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'source_version', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "sourceVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'event_type', type: 'varchar', length: 32, default: 'created' }),
    __metadata("design:type", String)
], CrmExecutionOrderSyncRecordEntity.prototype, "eventType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'order_no', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], CrmExecutionOrderSyncRecordEntity.prototype, "orderNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'company_name', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], CrmExecutionOrderSyncRecordEntity.prototype, "companyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'contract_no', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "contractNo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'contract_review_status', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "contractReviewStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'execution_order_name', type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], CrmExecutionOrderSyncRecordEntity.prototype, "executionOrderName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_carried_forward', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "isCarriedForward", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'execution_department', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "executionDepartment", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'account_manager_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "accountManagerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'product_manager_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "productManagerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_name', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "enterpriseName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'recognized_project_codes', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "recognizedProjectCodes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'intellectual_property_count', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "intellectualPropertyCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'declaration_ids_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "declarationIdsJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'payload_json', type: 'longtext' }),
    __metadata("design:type", String)
], CrmExecutionOrderSyncRecordEntity.prototype, "payloadJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'process_status', type: 'varchar', length: 32, default: 'received' }),
    __metadata("design:type", String)
], CrmExecutionOrderSyncRecordEntity.prototype, "processStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'failure_reason', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "failureReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'retry_count', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], CrmExecutionOrderSyncRecordEntity.prototype, "retryCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_processed_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmExecutionOrderSyncRecordEntity.prototype, "lastProcessedAt", void 0);
exports.CrmExecutionOrderSyncRecordEntity = CrmExecutionOrderSyncRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_crm_execution_order_sync_record'),
    (0, typeorm_1.Index)(['sourceRequestId'], { unique: true }),
    (0, typeorm_1.Index)(['sourceRecordId']),
    (0, typeorm_1.Index)(['orderNo']),
    (0, typeorm_1.Index)(['companyName']),
    (0, typeorm_1.Index)(['contractNo']),
    (0, typeorm_1.Index)(['sourceUpdatedAt']),
    (0, typeorm_1.Index)(['eventType']),
    (0, typeorm_1.Index)(['enterpriseId']),
    (0, typeorm_1.Index)(['processStatus'])
], CrmExecutionOrderSyncRecordEntity);
