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
exports.UserEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
const user_role_entity_1 = require("./user-role.entity");
let UserEntity = class UserEntity extends base_entity_1.BaseEntityModel {
};
exports.UserEntity = UserEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'portal_type', type: 'varchar', length: 16, default: 'admin' }),
    __metadata("design:type", String)
], UserEntity.prototype, "portalType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, unique: true }),
    __metadata("design:type", String)
], UserEntity.prototype, "username", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], UserEntity.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'real_name', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], UserEntity.prototype, "realName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'home_path', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "homePath", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'avatar_path', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "avatarPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'dept_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "deptId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "remark", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], UserEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'dept_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], UserEntity.prototype, "deptName", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => user_role_entity_1.UserRoleEntity, (item) => item.user),
    __metadata("design:type", Array)
], UserEntity.prototype, "userRoles", void 0);
exports.UserEntity = UserEntity = __decorate([
    (0, typeorm_1.Entity)('sys_user')
], UserEntity);
