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
exports.PermissionEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
const role_permission_entity_1 = require("./role-permission.entity");
let PermissionEntity = class PermissionEntity extends base_entity_1.BaseEntityModel {
};
exports.PermissionEntity = PermissionEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'portal_type', type: 'varchar', length: 16, default: 'admin' }),
    __metadata("design:type", String)
], PermissionEntity.prototype, "portalType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'app_code', type: 'varchar', length: 64, default: 'kjqb' }),
    __metadata("design:type", String)
], PermissionEntity.prototype, "appCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 128 }),
    __metadata("design:type", String)
], PermissionEntity.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 128 }),
    __metadata("design:type", String)
], PermissionEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 32 }),
    __metadata("design:type", String)
], PermissionEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], PermissionEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => role_permission_entity_1.RolePermissionEntity, (item) => item.permission),
    __metadata("design:type", Array)
], PermissionEntity.prototype, "rolePermissions", void 0);
exports.PermissionEntity = PermissionEntity = __decorate([
    (0, typeorm_1.Entity)('sys_permission'),
    (0, typeorm_1.Index)('uk_sys_permission_app_portal_code', ['appCode', 'portalType', 'code'], {
        unique: true,
    })
], PermissionEntity);
