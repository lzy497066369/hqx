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
exports.EnterpriseDocumentRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterpriseDocumentRecordEntity = class EnterpriseDocumentRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseDocumentRecordEntity = EnterpriseDocumentRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseDocumentRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_title', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseDocumentRecordEntity.prototype, "fileTitle", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_class', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseDocumentRecordEntity.prototype, "fileClass", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseDocumentRecordEntity.prototype, "fileStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_version', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseDocumentRecordEntity.prototype, "fileVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_start_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseDocumentRecordEntity.prototype, "fileStartDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_remark', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseDocumentRecordEntity.prototype, "fileRemark", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'file_path', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseDocumentRecordEntity.prototype, "filePath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterpriseDocumentRecordEntity.prototype, "status", void 0);
exports.EnterpriseDocumentRecordEntity = EnterpriseDocumentRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_document_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'status'])
], EnterpriseDocumentRecordEntity);
