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
exports.ClientUserProfileEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let ClientUserProfileEntity = class ClientUserProfileEntity extends base_entity_1.BaseEntityModel {
};
exports.ClientUserProfileEntity = ClientUserProfileEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', type: 'bigint' }),
    __metadata("design:type", String)
], ClientUserProfileEntity.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'current_enterprise_id',
        type: 'bigint',
        nullable: true,
    }),
    __metadata("design:type", Object)
], ClientUserProfileEntity.prototype, "currentEnterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], ClientUserProfileEntity.prototype, "position", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'role_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], ClientUserProfileEntity.prototype, "roleName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], ClientUserProfileEntity.prototype, "remark", void 0);
exports.ClientUserProfileEntity = ClientUserProfileEntity = __decorate([
    (0, typeorm_1.Entity)('biz_client_user_profile'),
    (0, typeorm_1.Index)(['userId'], { unique: true })
], ClientUserProfileEntity);
