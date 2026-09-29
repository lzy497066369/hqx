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
exports.ProjectMaterialRequirementEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let ProjectMaterialRequirementEntity = class ProjectMaterialRequirementEntity extends base_entity_1.BaseEntityModel {
};
exports.ProjectMaterialRequirementEntity = ProjectMaterialRequirementEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], ProjectMaterialRequirementEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'requirement_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], ProjectMaterialRequirementEntity.prototype, "requirementName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], ProjectMaterialRequirementEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'v1' }),
    __metadata("design:type", String)
], ProjectMaterialRequirementEntity.prototype, "version", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], ProjectMaterialRequirementEntity.prototype, "enabled", void 0);
exports.ProjectMaterialRequirementEntity = ProjectMaterialRequirementEntity = __decorate([
    (0, typeorm_1.Entity)('biz_project_material_requirement'),
    (0, typeorm_1.Index)(['projectId']),
    (0, typeorm_1.Index)(['enabled'])
], ProjectMaterialRequirementEntity);
