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
exports.PolicyProjectEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let PolicyProjectEntity = class PolicyProjectEntity extends base_entity_1.BaseEntityModel {
};
exports.PolicyProjectEntity = PolicyProjectEntity;
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], PolicyProjectEntity.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PolicyProjectEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'policy_type', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], PolicyProjectEntity.prototype, "policyType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'applicable_objects', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], PolicyProjectEntity.prototype, "applicableObjects", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'basic_description', type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PolicyProjectEntity.prototype, "basicDescription", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], PolicyProjectEntity.prototype, "enabled", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sort_num', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], PolicyProjectEntity.prototype, "sortNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], PolicyProjectEntity.prototype, "remark", void 0);
exports.PolicyProjectEntity = PolicyProjectEntity = __decorate([
    (0, typeorm_1.Entity)('biz_policy_project'),
    (0, typeorm_1.Index)(['code'], { unique: true })
], PolicyProjectEntity);
