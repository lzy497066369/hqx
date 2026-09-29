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
exports.AppClientEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let AppClientEntity = class AppClientEntity extends base_entity_1.BaseEntityModel {
};
exports.AppClientEntity = AppClientEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'app_code', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], AppClientEntity.prototype, "appCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'client_id', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], AppClientEntity.prototype, "clientId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'client_type', type: 'varchar', length: 32, default: 'public' }),
    __metadata("design:type", String)
], AppClientEntity.prototype, "clientType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'redirect_uris', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AppClientEntity.prototype, "redirectUris", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'post_logout_redirect_uris', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AppClientEntity.prototype, "postLogoutRedirectUris", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], AppClientEntity.prototype, "status", void 0);
exports.AppClientEntity = AppClientEntity = __decorate([
    (0, typeorm_1.Entity)('sys_app_client'),
    (0, typeorm_1.Index)('uk_sys_app_client_id', ['clientId'], { unique: true })
], AppClientEntity);
