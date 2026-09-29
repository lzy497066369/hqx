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
exports.CrmIntegrationNonceEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let CrmIntegrationNonceEntity = class CrmIntegrationNonceEntity extends base_entity_1.BaseEntityModel {
};
exports.CrmIntegrationNonceEntity = CrmIntegrationNonceEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'client_id', type: 'bigint' }),
    __metadata("design:type", String)
], CrmIntegrationNonceEntity.prototype, "clientId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], CrmIntegrationNonceEntity.prototype, "nonce", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'expires_at', type: 'datetime' }),
    __metadata("design:type", Date)
], CrmIntegrationNonceEntity.prototype, "expiresAt", void 0);
exports.CrmIntegrationNonceEntity = CrmIntegrationNonceEntity = __decorate([
    (0, typeorm_1.Entity)('biz_crm_integration_nonce'),
    (0, typeorm_1.Index)(['clientId', 'nonce'], { unique: true }),
    (0, typeorm_1.Index)(['expiresAt'])
], CrmIntegrationNonceEntity);
