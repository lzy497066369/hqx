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
exports.TianyanchaApiCallLogEntity = void 0;
const typeorm_1 = require("typeorm");
let TianyanchaApiCallLogEntity = class TianyanchaApiCallLogEntity {
};
exports.TianyanchaApiCallLogEntity = TianyanchaApiCallLogEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ type: 'bigint' }),
    __metadata("design:type", String)
], TianyanchaApiCallLogEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'api_code', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], TianyanchaApiCallLogEntity.prototype, "apiCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'api_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], TianyanchaApiCallLogEntity.prototype, "apiName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'api_url', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], TianyanchaApiCallLogEntity.prototype, "apiUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'http_method', type: 'varchar', length: 16 }),
    __metadata("design:type", String)
], TianyanchaApiCallLogEntity.prototype, "httpMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_keyword', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "requestKeyword", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_params_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "requestParamsJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_body_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "requestBodyJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'request_headers_masked_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "requestHeadersMaskedJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'response_status', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], TianyanchaApiCallLogEntity.prototype, "responseStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'http_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "httpStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tyc_code', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "tycCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tyc_message', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "tycMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'response_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "responseJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'response_hash', type: 'char', length: 64, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "responseHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tyc_enterprise_id', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "tycEnterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'credit_code', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "creditCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'company_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "companyName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'duration_ms', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "durationMs", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'error_message', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "errorMessage", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'created_by', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], TianyanchaApiCallLogEntity.prototype, "createdBy", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at', type: 'datetime' }),
    __metadata("design:type", Date)
], TianyanchaApiCallLogEntity.prototype, "createdAt", void 0);
exports.TianyanchaApiCallLogEntity = TianyanchaApiCallLogEntity = __decorate([
    (0, typeorm_1.Entity)('biz_tianyancha_api_call_log'),
    (0, typeorm_1.Index)(['apiCode']),
    (0, typeorm_1.Index)(['enterpriseId']),
    (0, typeorm_1.Index)(['tycEnterpriseId']),
    (0, typeorm_1.Index)(['creditCode']),
    (0, typeorm_1.Index)(['companyName']),
    (0, typeorm_1.Index)(['responseStatus']),
    (0, typeorm_1.Index)(['createdAt']),
    (0, typeorm_1.Index)(['createdBy'])
], TianyanchaApiCallLogEntity);
