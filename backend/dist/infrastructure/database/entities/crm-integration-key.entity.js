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
exports.CrmIntegrationKeyEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let CrmIntegrationKeyEntity = class CrmIntegrationKeyEntity extends base_entity_1.BaseEntityModel {
};
exports.CrmIntegrationKeyEntity = CrmIntegrationKeyEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'client_id', type: 'bigint' }),
    __metadata("design:type", String)
], CrmIntegrationKeyEntity.prototype, "clientId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'key_id', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], CrmIntegrationKeyEntity.prototype, "keyId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'secret_encrypted', type: 'longtext' }),
    __metadata("design:type", String)
], CrmIntegrationKeyEntity.prototype, "secretEncrypted", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'scopes', type: 'varchar', length: 255, default: 'contracts,execution_orders,status' }),
    __metadata("design:type", String)
], CrmIntegrationKeyEntity.prototype, "scopes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], CrmIntegrationKeyEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'expires_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationKeyEntity.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_used_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], CrmIntegrationKeyEntity.prototype, "lastUsedAt", void 0);
exports.CrmIntegrationKeyEntity = CrmIntegrationKeyEntity = __decorate([
    (0, typeorm_1.Entity)('biz_crm_integration_key'),
    (0, typeorm_1.Index)(['clientId', 'keyId'], { unique: true }),
    (0, typeorm_1.Index)(['clientId']),
    (0, typeorm_1.Index)(['status'])
], CrmIntegrationKeyEntity);
