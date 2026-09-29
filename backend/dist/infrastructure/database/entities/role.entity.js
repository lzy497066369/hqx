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
exports.RoleEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
const role_permission_entity_1 = require("./role-permission.entity");
const user_role_entity_1 = require("./user-role.entity");
let RoleEntity = class RoleEntity extends base_entity_1.BaseEntityModel {
};
exports.RoleEntity = RoleEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'portal_type', type: 'varchar', length: 16, default: 'admin' }),
    __metadata("design:type", String)
], RoleEntity.prototype, "portalType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'app_code', type: 'varchar', length: 64, default: 'kjqb' }),
    __metadata("design:type", String)
], RoleEntity.prototype, "appCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], RoleEntity.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], RoleEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], RoleEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], RoleEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => user_role_entity_1.UserRoleEntity, (item) => item.role),
    __metadata("design:type", Array)
], RoleEntity.prototype, "userRoles", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => role_permission_entity_1.RolePermissionEntity, (item) => item.role),
    __metadata("design:type", Array)
], RoleEntity.prototype, "rolePermissions", void 0);
exports.RoleEntity = RoleEntity = __decorate([
    (0, typeorm_1.Entity)('sys_role'),
    (0, typeorm_1.Index)('uk_sys_role_app_portal_code', ['appCode', 'portalType', 'code'], {
        unique: true,
    })
], RoleEntity);
