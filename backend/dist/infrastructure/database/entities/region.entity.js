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
exports.RegionEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let RegionEntity = class RegionEntity extends base_entity_1.BaseEntityModel {
};
exports.RegionEntity = RegionEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'parent_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], RegionEntity.prototype, "parentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], RegionEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 16 }),
    __metadata("design:type", String)
], RegionEntity.prototype, "level", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'leader_user_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], RegionEntity.prototype, "leaderUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'leader_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], RegionEntity.prototype, "leaderName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], RegionEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sort_num', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], RegionEntity.prototype, "sortNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], RegionEntity.prototype, "remark", void 0);
exports.RegionEntity = RegionEntity = __decorate([
    (0, typeorm_1.Entity)('biz_region'),
    (0, typeorm_1.Index)(['parentId']),
    (0, typeorm_1.Index)(['level']),
    (0, typeorm_1.Index)(['leaderUserId']),
    (0, typeorm_1.Index)(['status'])
], RegionEntity);
