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
exports.CrmIntegrationClientEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let CrmIntegrationClientEntity = class CrmIntegrationClientEntity extends base_entity_1.BaseEntityModel {
};
exports.CrmIntegrationClientEntity = CrmIntegrationClientEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'app_id', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], CrmIntegrationClientEntity.prototype, "appId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], CrmIntegrationClientEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'allowed_ip_cidrs', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationClientEntity.prototype, "allowedIpCidrs", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'rate_limit_per_minute', type: 'int', default: 60 }),
    __metadata("design:type", Number)
], CrmIntegrationClientEntity.prototype, "rateLimitPerMinute", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], CrmIntegrationClientEntity.prototype, "status", void 0);
exports.CrmIntegrationClientEntity = CrmIntegrationClientEntity = __decorate([
    (0, typeorm_1.Entity)('biz_crm_integration_client'),
    (0, typeorm_1.Index)(['appId'], { unique: true }),
    (0, typeorm_1.Index)(['status'])
], CrmIntegrationClientEntity);
