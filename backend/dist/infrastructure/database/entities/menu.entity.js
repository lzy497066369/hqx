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
exports.MenuEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let MenuEntity = class MenuEntity extends base_entity_1.BaseEntityModel {
};
exports.MenuEntity = MenuEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'portal_type', type: 'varchar', length: 16, default: 'admin' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], MenuEntity.prototype, "portalType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'app_code', type: 'varchar', length: 64, default: 'kjqb' }),
    __metadata("design:type", String)
], MenuEntity.prototype, "appCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'parent_id', type: 'bigint', nullable: true }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", Object)
], MenuEntity.prototype, "parentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 128 }),
    __metadata("design:type", String)
], MenuEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255 }),
    __metadata("design:type", String)
], MenuEntity.prototype, "path", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], MenuEntity.prototype, "component", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'redirect_path', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], MenuEntity.prototype, "redirectPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'menu_type', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], MenuEntity.prototype, "menuType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], MenuEntity.prototype, "icon", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], MenuEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'order_num', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], MenuEntity.prototype, "orderNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], MenuEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'auth_code', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], MenuEntity.prototype, "authCode", void 0);
exports.MenuEntity = MenuEntity = __decorate([
    (0, typeorm_1.Entity)('sys_menu'),
    (0, typeorm_1.Index)('idx_sys_menu_app_portal', ['appCode', 'portalType']),
    (0, typeorm_1.Index)('idx_sys_menu_app_portal_parent', ['appCode', 'portalType', 'parentId'])
], MenuEntity);
