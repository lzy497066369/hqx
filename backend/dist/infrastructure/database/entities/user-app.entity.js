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
exports.UserAppEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let UserAppEntity = class UserAppEntity extends base_entity_1.BaseEntityModel {
};
exports.UserAppEntity = UserAppEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', type: 'bigint' }),
    __metadata("design:type", String)
], UserAppEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'app_code', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], UserAppEntity.prototype, "appCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'portal_type', type: 'varchar', length: 16, default: 'admin' }),
    __metadata("design:type", String)
], UserAppEntity.prototype, "portalType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'home_path', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], UserAppEntity.prototype, "homePath", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_default', type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], UserAppEntity.prototype, "isDefault", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], UserAppEntity.prototype, "status", void 0);
exports.UserAppEntity = UserAppEntity = __decorate([
    (0, typeorm_1.Entity)('sys_user_app'),
    (0, typeorm_1.Index)('uk_sys_user_app_portal', ['userId', 'appCode', 'portalType'], {
        unique: true,
    })
], UserAppEntity);
